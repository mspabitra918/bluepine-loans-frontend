"use client";

import { useRef, useState } from "react";
import { Check, FileSearch, Loader2, Search, XCircle } from "lucide-react";
import { Button, ButtonLink, InputField } from "@/components/ui";
import { LOAN_PURPOSES, LOAN_TERMS, labelOf } from "@/components/apply/options";
import { routes, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { formatCurrency } from "@/lib/loan";
import {
  APPLICATION_ID_PATTERN,
  STATUS_INFO,
  STATUS_TIMELINE,
  normalizeApplicationId,
  type ApplicationSummary,
} from "@/lib/application-status";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = { applicationId?: string; email?: string };

const toneStyles = {
  info: "bg-brand-50 text-brand-800 ring-brand-200",
  warn: "bg-accent-100 text-accent-600 ring-accent-400/40",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  neutral: "bg-wash text-body ring-line",
  danger: "bg-red-50 text-red-700 ring-red-200",
};

const dateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

export function TrackLoanForm({ initialId = "" }: { initialId?: string }) {
  const [applicationId, setApplicationId] = useState(initialId);
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [result, setResult] = useState<ApplicationSummary | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = normalizeApplicationId(applicationId);
    const found: Errors = {};
    if (!APPLICATION_ID_PATTERN.test(id)) found.applicationId = "Enter the numeric ID from your confirmation email, e.g. 34343.";
    if (!EMAIL.test(email.trim())) found.email = "Enter the email you applied with.";
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    setLookupError(null);
    setResult(null);
    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId: id, email: email.trim() }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.application) {
        setResult(json.application);
        requestAnimationFrame(() => resultRef.current?.focus());
      } else {
        setLookupError(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setLookupError("We couldn’t reach our servers. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={onSubmit}
        method="post" // keeps the email out of the URL if submitted before hydration
        noValidate
        className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-brand-900/5 sm:p-8"
      >
        <div className="flex items-center gap-3.5">
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
            <FileSearch className="size-5" aria-hidden />
          </span>
          <div>
            <h2 className="text-xl font-bold text-ink">Find your application</h2>
            <p className="mt-0.5 text-sm text-body">Use the application ID from your confirmation email.</p>
          </div>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-[1fr_1.4fr]">
          <InputField
            label="Application ID"
            name="applicationId"
            inputMode="numeric"
            autoComplete="off"
            placeholder="e.g. 34343"
            value={applicationId}
            onChange={(e) => {
              setApplicationId(e.target.value);
              if (errors.applicationId) setErrors((p) => ({ ...p, applicationId: undefined }));
            }}
            error={errors.applicationId}
          />
          <InputField
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            error={errors.email}
          />
        </div>
        <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" disabled={loading}>
          {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Search className="size-4" aria-hidden />}
          {loading ? "Checking…" : "Check status"}
        </Button>

        {lookupError && (
          <div role="alert" className="mt-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <XCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <p>
              {lookupError} Need help? Call{" "}
              <a href={siteConfig.contact.phoneHref} className="font-semibold underline">
                {siteConfig.contact.phone}
              </a>
              .
            </p>
          </div>
        )}
      </form>

      {result && <StatusCard app={result} cardRef={resultRef} />}
    </div>
  );
}

function StatusCard({ app, cardRef }: { app: ApplicationSummary; cardRef: React.RefObject<HTMLDivElement | null> }) {
  const info = STATUS_INFO[app.status];
  const stepIndex = STATUS_TIMELINE.findIndex((s) => s.status === app.status);
  const offPath = stepIndex === -1; // declined / withdrawn

  return (
    <div
      ref={cardRef}
      tabIndex={-1}
      aria-live="polite"
      className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-brand-900/5 outline-none sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Application #{app.applicationId}</p>
          <h2 className="mt-1 text-2xl font-bold text-ink">Hi {app.firstName}, here’s your status</h2>
        </div>
        <span className={cn("inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1", toneStyles[info.tone])}>
          <span className="size-1.5 rounded-full bg-current" aria-hidden />
          {info.label}
        </span>
      </div>

      <p className="mt-4 text-body">{info.message}</p>

      {!offPath && (
        <ol className="mt-8 grid grid-cols-5 gap-2" aria-label="Application progress">
          {STATUS_TIMELINE.map((s, i) => {
            const done = i < stepIndex || (i === stepIndex && app.status === "funded");
            const current = i === stepIndex && !done;
            return (
              <li key={s.status} className="flex flex-col items-center text-center">
                <div className="flex w-full items-center">
                  <span className={cn("h-0.5 flex-1", i === 0 ? "invisible" : i <= stepIndex ? "bg-brand-700" : "bg-line")} />
                  <span
                    className={cn(
                      "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                      done && "bg-brand-700 text-white",
                      current && "bg-brand-100 text-brand-800 ring-2 ring-brand-700",
                      !done && !current && "bg-wash text-muted",
                    )}
                  >
                    {done ? <Check className="size-4" aria-hidden /> : i + 1}
                  </span>
                  <span
                    className={cn("h-0.5 flex-1", i === STATUS_TIMELINE.length - 1 ? "invisible" : i < stepIndex ? "bg-brand-700" : "bg-line")}
                  />
                </div>
                <span className={cn("mt-2 text-xs font-medium", current ? "text-ink" : "text-muted")}>
                  {s.label}
                  {current && <span className="sr-only"> (current step)</span>}
                </span>
              </li>
            );
          })}
        </ol>
      )}

      <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-line bg-wash/60 p-4">
          <dt className="text-xs uppercase tracking-wide text-muted">Amount requested</dt>
          <dd className="mt-1 text-base font-semibold text-ink">{formatCurrency(app.amount, true)}</dd>
        </div>
        <div className="rounded-xl border border-line bg-wash/60 p-4">
          <dt className="text-xs uppercase tracking-wide text-muted">Term</dt>
          <dd className="mt-1 text-base font-semibold text-ink">{labelOf(LOAN_TERMS, app.loanTerm)}</dd>
        </div>
        <div className="rounded-xl border border-line bg-wash/60 p-4">
          <dt className="text-xs uppercase tracking-wide text-muted">Purpose</dt>
          <dd className="mt-1 text-base font-semibold text-ink">{labelOf(LOAN_PURPOSES, app.purpose)}</dd>
        </div>
        <div className="rounded-xl border border-line bg-wash/60 p-4">
          <dt className="text-xs uppercase tracking-wide text-muted">Submitted</dt>
          <dd className="mt-1 text-base font-semibold text-ink">{dateTime(app.submittedAt)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-muted">Last updated {dateTime(app.updatedAt)}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href={routes.contact} variant="secondary" size="sm">
          Contact support
        </ButtonLink>
        {app.status === "declined" || app.status === "withdrawn" ? (
          <ButtonLink href={routes.apply} size="sm">
            Start a new application
          </ButtonLink>
        ) : null}
      </div>
    </div>
  );
}
