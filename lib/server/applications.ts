// Server-only data access for loan applications.
//
// If BACKEND_API_URL is set, requests are forwarded to the real backend:
//   POST {BACKEND_API_URL}/api/apply/submit                 body: { data: ApplicationFormData } → { applicationId }
//   GET  {BACKEND_API_URL}/api/application-status?id=&email=  → { application } | 404
//
// Otherwise an in-memory demo store is used (seeded with application 34343).
// It resets on restart and isn't shared between server instances: never
// rely on it in production.

import { emptyApplication, type ApplicationFormData, type Section } from "@/components/apply/types";
import type { ApplicationStatus, ApplicationSummary } from "@/lib/application-status";

const BACKEND = process.env.BACKEND_API_URL?.replace(/\/+$/, "");

export class BackendError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/* ------------------------------------------------------------------ */
/* Payload sanitising                                                  */
/* ------------------------------------------------------------------ */

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Rebuild the payload from the known shape: unknown keys are dropped and any
 * value whose type doesn't match the template falls back to the empty value,
 * so validation then reports it. Returns null if the body isn't an object.
 */
export function sanitizeApplication(raw: unknown): ApplicationFormData | null {
  if (!isRecord(raw)) return null;
  const template = emptyApplication();
  const out = emptyApplication();

  for (const section of Object.keys(template) as Section[]) {
    const src = isRecord(raw[section]) ? raw[section] : {};
    const tpl = template[section] as Record<string, unknown>;
    const dst = out[section] as Record<string, unknown>;
    for (const key of Object.keys(tpl)) {
      const value = src[key];
      const expected = tpl[key];
      if (key === "directDeposit") {
        dst[key] = typeof value === "boolean" ? value : null;
      } else if (typeof value === typeof expected) {
        dst[key] = typeof value === "string" ? value.trim().slice(0, 200) : value;
      }
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Demo store                                                          */
/* ------------------------------------------------------------------ */

type StoredApplication = ApplicationSummary & { email: string };

const store: Map<string, StoredApplication> = ((globalThis as Record<string, unknown>)
  .__bluepineApplications ??= seed()) as Map<string, StoredApplication>;

function seed() {
  const map = new Map<string, StoredApplication>();
  const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();
  const demo: StoredApplication = {
    applicationId: "34343",
    email: "demo@bluepineloans.com",
    firstName: "Jordan",
    amount: 10000,
    loanTerm: 36,
    purpose: "debt_consolidation",
    status: "under_review" satisfies ApplicationStatus,
    submittedAt: daysAgo(2),
    updatedAt: daysAgo(1),
  };
  map.set(demo.applicationId, demo);
  return map;
}

function newId() {
  let id: string;
  do id = String(10000 + Math.floor(Math.random() * 90000));
  while (store.has(id));
  return id;
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

async function backendPost(path: string, body: unknown) {
  const res = await fetch(`${BACKEND}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  return res;
}

export async function createApplication(data: ApplicationFormData): Promise<{ applicationId: string }> {
  if (BACKEND) {
    // The backend's /api/apply/submit reads req.body.data (the sectioned
    // ApplicationFormData), so wrap the payload rather than posting it raw.
    const res = await backendPost("/api/apply/submit", { data });
    if (!res.ok) {
      // A 409 means a duplicate/ineligible applicant; surface its applicationId
      // when present so the caller can still show something useful.
      let message = `Backend rejected application (${res.status})`;
      try {
        const err = (await res.json()) as { error?: string };
        if (err?.error) message = err.error;
      } catch {
        /* non-JSON error body */
      }
      throw new BackendError(res.status, message);
    }
    const json = (await res.json()) as { applicationId: string | number };
    return { applicationId: String(json.applicationId) };
  }

  const now = new Date().toISOString();
  const record: StoredApplication = {
    applicationId: newId(),
    email: data.personal.email.toLowerCase(),
    firstName: data.personal.firstName,
    amount: data.loan.amount,
    loanTerm: data.loan.loanTerm,
    purpose: data.loan.purpose,
    status: "submitted",
    submittedAt: now,
    updatedAt: now,
  };
  store.set(record.applicationId, record);
  return { applicationId: record.applicationId };
}

// Maps the backend's loan-application status values onto the small set the
// public track-loan page understands.
function mapBackendStatus(raw: string | undefined | null): ApplicationStatus {
  switch ((raw || "").toLowerCase()) {
    case "funded":
      return "funded";
    case "declined":
    case "declined_pb":
    case "declined_hd":
    case "rejected":
      return "declined";
    case "withdrawn":
    case "cancelled":
    case "canceled":
      return "withdrawn";
    case "bank_verification_pending":
    case "bank_reverification":
    case "request_a_call":
      return "verification";
    case "bank_verification_completed":
      return "approved";
    default:
      return "under_review";
  }
}

interface BackendStatusApplication {
  id: string;
  first_name: string;
  loan_amount: number | string;
  loan_term: number | string;
  loan_purpose: string;
  status: string;
  created_at: string;
  updated_at: string;
}

/** Returns null when the ID doesn't exist or the email doesn't match. */
export async function findApplication(
  applicationId: string,
  email: string,
): Promise<ApplicationSummary | null> {
  if (BACKEND) {
    const qs = new URLSearchParams({ id: applicationId, email });
    const res = await fetch(`${BACKEND}/api/application-status?${qs.toString()}`, {
      cache: "no-store",
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new BackendError(res.status, `Status lookup failed (${res.status})`);
    const json = (await res.json()) as { application?: BackendStatusApplication };
    const a = json.application;
    if (!a) return null;
    return {
      applicationId: String(a.id),
      firstName: a.first_name,
      amount: Number(a.loan_amount) || 0,
      loanTerm: Number(a.loan_term) || 0,
      purpose: a.loan_purpose,
      status: mapBackendStatus(a.status),
      submittedAt: a.created_at,
      updatedAt: a.updated_at,
    };
  }

  const record = store.get(applicationId);
  if (!record || record.email !== email.trim().toLowerCase()) return null;
  const { email: _omit, ...summary } = record;
  void _omit;
  return summary;
}
