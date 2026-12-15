"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Lock, Loader2 } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui";
import { routes, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { BankingStep, EmploymentStep, LoanStep, PersonalStep, ReviewStep } from "./steps";
import { emptyApplication, type ApplicationFormData, type FieldOf, type Section } from "./types";
import { SECTIONS, validateSection, type Errors } from "./validation";

const STEP_INFO: Record<Section, { title: string; short: string; intro: string }> = {
  loan: { title: "Your loan", short: "Loan", intro: "Choose an amount and term. You can change these before you sign." },
  personal: { title: "About you", short: "About you", intro: "We use this to verify your identity. It takes about 3 minutes." },
  employment: { title: "Income", short: "Income", intro: "Tell us how you’re paid so we can offer an affordable payment." },
  banking: { title: "Bank account", short: "Bank", intro: "Where we’ll send your funds if you’re approved." },
  consent: { title: "Review & submit", short: "Review", intro: "Check your details, then accept the agreements to submit." },
};

type Status = { kind: "editing" } | { kind: "submitting" } | { kind: "done"; applicationId: string; email: string };

export function ApplyWizard({ initialAmount, initialTerm }: { initialAmount: number; initialTerm: number }) {
  const [data, setData] = useState<ApplicationFormData>(() => emptyApplication(initialAmount, initialTerm));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<Section, Errors>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "editing" });
  const [dirty, setDirty] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef<"error" | "heading" | null>(null);

  const section = SECTIONS[step];
  const sectionErrors = errors[section] ?? {};

  // Warn before leaving with an unfinished application.
  useEffect(() => {
    if (!dirty || status.kind === "done") return;
    const onUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onUnload);
    return () => window.removeEventListener("beforeunload", onUnload);
  }, [dirty, status.kind]);

  // After a step change or failed validation, move focus where it's useful.
  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    if (target === "error") {
      bodyRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid] input')?.focus();
    } else {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      topRef.current?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
    }
  });

  const makeSetter = useCallback(
    <S extends Section>(s: S) =>
      <K extends FieldOf<S>>(field: K, value: ApplicationFormData[S][K]) => {
        setDirty(true);
        setData((prev) => ({ ...prev, [s]: { ...prev[s], [field]: value } }));
        setErrors((prev) => {
          const current = prev[s];
          // DOB parts share a single "dob" error key.
          const key = String(field).startsWith("dob") ? "dob" : field;
          if (!current?.[key]) return prev;
          const { [key]: _removed, ...rest } = current;
          void _removed;
          return { ...prev, [s]: rest };
        });
      },
    [],
  );

  const goToStep = (i: number) => {
    setStep(i);
    setFormError(null);
    pendingFocus.current = "heading";
  };

  const next = () => {
    const found = validateSection(section, data);
    setErrors((prev) => ({ ...prev, [section]: found }));
    if (Object.keys(found).length) {
      pendingFocus.current = "error";
      return false;
    }
    return true;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!next()) return;
    if (step < SECTIONS.length - 1) return goToStep(step + 1);

    // Final step: re-check every section before sending.
    for (let i = 0; i < SECTIONS.length; i++) {
      const found = validateSection(SECTIONS[i], data);
      if (Object.keys(found).length) {
        setErrors((prev) => ({ ...prev, [SECTIONS[i]]: found }));
        goToStep(i);
        return;
      }
    }

    setStatus({ kind: "submitting" });
    setFormError(null);
    try {
      const res = await fetch("/api/apply/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok && json.applicationId) {
        setStatus({ kind: "done", applicationId: String(json.applicationId), email: data.personal.email });
        topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      setStatus({ kind: "editing" });
      if (res.status === 422 && json.errors) {
        const serverErrors = json.errors as Partial<Record<Section, Errors>>;
        setErrors(serverErrors);
        const first = SECTIONS.findIndex((s) => serverErrors[s]);
        if (first >= 0) goToStep(first);
      }
      setFormError(json.error ?? "Something went wrong. Please try again.");
    } catch {
      setStatus({ kind: "editing" });
      setFormError("We couldn’t reach our servers. Check your connection and try again.");
    }
  };

  if (status.kind === "done") {
    return (
      <div ref={topRef} className="scroll-mt-24 rounded-3xl border border-line bg-white p-8 text-center shadow-xl shadow-brand-900/5 sm:p-12" role="status">
        <CheckCircle2 className="mx-auto size-14 text-brand-700" aria-hidden />
        <h2 className="mt-5 text-3xl font-bold text-ink">Application submitted</h2>
        <p className="mx-auto mt-3 max-w-lg text-body">
          Thanks, {data.personal.firstName}. We’ve received your application. You can track it any time with the ID
          below and <span className="font-semibold text-ink">{status.email}</span>.
        </p>
        <div className="mx-auto mt-8 max-w-sm rounded-2xl bg-brand-50 p-6">
          <p className="text-sm text-body">Your application ID</p>
          <p className="mt-1 text-4xl font-bold tracking-wider text-brand-800">{status.applicationId}</p>
          <p className="mt-2 text-xs text-muted">Save this number. You’ll need it, with your email, to check your status.</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={`${routes.track}?id=${status.applicationId}`}>Track your application</ButtonLink>
          <ButtonLink href={routes.home} variant="secondary">Back to home</ButtonLink>
        </div>
      </div>
    );
  }

  const isLast = step === SECTIONS.length - 1;
  const submitting = status.kind === "submitting";

  return (
    <div ref={topRef} className="scroll-mt-24">
      {/* Progress */}
      <nav aria-label="Application progress" className="mb-8">
        <ol className="flex items-center gap-2">
          {SECTIONS.map((s, i) => {
            const done = i < step;
            const current = i === step;
            return (
              <li key={s} className="flex flex-1 items-center gap-2">
                <button
                  type="button"
                  disabled={!done}
                  onClick={() => goToStep(i)}
                  aria-current={current ? "step" : undefined}
                  className={cn("flex items-center gap-2 text-left", done && "cursor-pointer")}
                >
                  <span
                    className={cn(
                      "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                      done && "bg-brand-700 text-white",
                      current && "bg-brand-100 text-brand-800 ring-2 ring-brand-700",
                      !done && !current && "bg-wash text-muted",
                    )}
                  >
                    {done ? <Check className="size-4" aria-hidden /> : i + 1}
                  </span>
                  <span className={cn("hidden text-sm font-medium md:inline", current ? "text-ink" : "text-muted")}>
                    {STEP_INFO[s].short}
                  </span>
                  <span className="sr-only">{done ? " (completed)" : current ? " (current)" : ""}</span>
                </button>
                {i < SECTIONS.length - 1 && (
                  <span className={cn("h-0.5 flex-1 rounded", i < step ? "bg-brand-700" : "bg-line")} aria-hidden />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <form onSubmit={onSubmit} method="post" noValidate className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-brand-900/5 sm:p-10">
        <p className="text-sm font-semibold text-brand-600">
          Step {step + 1} of {SECTIONS.length}
        </p>
        <h2 tabIndex={-1} className="mt-1 text-2xl font-bold text-ink outline-none sm:text-3xl">
          {STEP_INFO[section].title}
        </h2>
        <p className="mt-2 text-body">{STEP_INFO[section].intro}</p>

        {Object.keys(sectionErrors).length > 0 && (
          <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            Please fix the highlighted {Object.keys(sectionErrors).length === 1 ? "field" : "fields"} to continue.
          </div>
        )}
        {formError && !Object.keys(sectionErrors).length && (
          <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {formError}
          </div>
        )}

        <div ref={bodyRef} className="mt-8">
          {section === "loan" && <LoanStep value={data.loan} errors={sectionErrors} set={makeSetter("loan")} />}
          {section === "personal" && <PersonalStep value={data.personal} errors={sectionErrors} set={makeSetter("personal")} />}
          {section === "employment" && <EmploymentStep value={data.employment} errors={sectionErrors} set={makeSetter("employment")} />}
          {section === "banking" && <BankingStep value={data.banking} errors={sectionErrors} set={makeSetter("banking")} />}
          {section === "consent" && (
            <ReviewStep data={data} errors={sectionErrors} set={makeSetter("consent")} goTo={(s) => goToStep(SECTIONS.indexOf(s))} />
          )}
        </div>

        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <Button variant="secondary" onClick={() => goToStep(step - 1)} disabled={submitting}>
              <ArrowLeft className="size-4" aria-hidden /> Back
            </Button>
          ) : (
            <Link href={routes.home} className="text-center text-sm font-medium text-muted hover:text-ink">
              Cancel
            </Link>
          )}
          <Button type="submit" size="lg" variant={isLast ? "accent" : "primary"} disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden /> Submitting…
              </>
            ) : isLast ? (
              "Submit application"
            ) : (
              <>
                Continue <ArrowRight className="size-4" aria-hidden />
              </>
            )}
          </Button>
        </div>
      </form>

      <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted">
        <Lock className="size-3.5" aria-hidden />
        Your information is encrypted in transit and used only to process your {siteConfig.name} application.
      </p>
    </div>
  );
}
