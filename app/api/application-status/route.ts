// GET /api/application-status?id=&email=
//
// Proxies the browser's status lookup to the backend so BACKEND_API_URL stays
// server-side. Returns the backend's raw application shape:
//   { application: { id, first_name, loan_amount, status, created_at, ... } }
// When BACKEND_API_URL is unset, a small in-memory demo application is served
// (ID 34343 / demo@bluepineloans.com) so the page works without a backend.

const BACKEND = process.env.BACKEND_API_URL?.replace(/\/+$/, "");

const ID_PATTERN = /^\d{5}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NOT_FOUND =
  "No application found. Please check your Application ID and email address.";

const daysAgo = (n: number) =>
  new Date(Date.now() - n * 86_400_000).toISOString();

const DEMO = {
  id: "34343",
  first_name: "Jordan",
  last_name: "Lee",
  email: "demo@bluepineloans.com",
  loan_amount: 10000,
  loan_purpose: "debt_consolidation",
  loan_term: 36,
  status: "bank_verification_pending",
  created_at: daysAgo(2),
  updated_at: daysAgo(1),
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = (searchParams.get("id") ?? "").trim();
  const email = (searchParams.get("email") ?? "").trim();

  if (!ID_PATTERN.test(id) || !EMAIL.test(email)) {
    return Response.json(
      { error: "Enter a valid application ID and email address." },
      { status: 400 },
    );
  }

  if (BACKEND) {
    try {
      const qs = new URLSearchParams({ id, email });
      const res = await fetch(
        `${BACKEND}/api/application-status?${qs.toString()}`,
        { cache: "no-store" },
      );
      const body = (await res.json().catch(() => null)) as {
        application?: unknown;
        error?: string;
      } | null;

      if (res.status === 404) {
        return Response.json({ error: NOT_FOUND }, { status: 404 });
      }
      if (!res.ok) {
        return Response.json(
          { error: body?.error ?? "We couldn't check your status right now." },
          { status: 502 },
        );
      }
      return Response.json({ application: body?.application ?? null });
    } catch (err) {
      console.error("[application-status]", err);
      return Response.json(
        { error: "We couldn't check your status right now. Please try again." },
        { status: 502 },
      );
    }
  }

  // Demo fallback — same opaque message whether the ID or the email is wrong.
  if (id === DEMO.id && email.toLowerCase() === DEMO.email) {
    return Response.json({ application: DEMO });
  }
  return Response.json({ error: NOT_FOUND }, { status: 404 });
}
