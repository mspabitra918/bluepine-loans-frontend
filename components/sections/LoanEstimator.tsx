"use client";

import { useState } from "react";
import { siteConfig, routes } from "@/config/site";
import { loanSummary, formatCurrency } from "@/lib/loan";
import { ButtonLink } from "@/components/ui";
import { cn } from "@/lib/cn";

const { minAmount, maxAmount, defaultAmount, step, terms, defaultTerm, apr } =
  siteConfig.loan;

type LoanEstimatorProps = { detailed?: boolean; className?: string };

export function LoanEstimator({
  detailed = false,
  className,
}: LoanEstimatorProps) {
  const [amount, setAmount] = useState<number>(defaultAmount);
  const [term, setTerm] = useState<number>(defaultTerm);
  const { monthly, totalPaid, totalInterest } = loanSummary(amount, apr, term);
  const fill = ((amount - minAmount) / (maxAmount - minAmount)) * 100;

  return (
    <div
      className={cn(
        "rounded-3xl border border-line bg-white p-6 shadow-xl shadow-brand-900/10 sm:p-8",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-ink">Loan estimator</h2>
        <span className="rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-600">
          Fixed {apr}% APR
        </span>
      </div>

      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <label
            htmlFor="loan-amount"
            className="text-sm font-medium text-body"
          >
            Amount
          </label>
          <output htmlFor="loan-amount" className="text-2xl font-bold text-ink">
            {formatCurrency(amount, true)}
          </output>
        </div>
        <input
          id="loan-amount"
          type="range"
          min={minAmount}
          max={maxAmount}
          step={step}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="range-brand mt-4 w-full"
          style={{ "--fill": `${fill}%` } as React.CSSProperties}
        />
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>{formatCurrency(minAmount, true)}</span>
          <span>{formatCurrency(maxAmount, true)}</span>
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium text-body">Term (months)</legend>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {terms.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={term === t}
              onClick={() => setTerm(t)}
              className={cn(
                "rounded-xl border py-2.5 text-sm font-semibold transition-colors",
                term === t
                  ? "border-brand-700 bg-brand-700 text-white"
                  : "border-line text-ink hover:border-brand-200 hover:bg-brand-50",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 rounded-2xl bg-brand-50 p-5">
        <p className="text-sm text-body">Estimated monthly</p>
        <p className="mt-1 text-3xl font-bold text-brand-800">
          {formatCurrency(monthly)}
          <span className="text-base font-medium text-body">/mo</span>
        </p>
        {detailed && (
          <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-brand-100 pt-4 text-sm">
            <div>
              <dt className="text-muted">Total interest</dt>
              <dd className="font-semibold text-ink">
                {formatCurrency(totalInterest)}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Total repaid</dt>
              <dd className="font-semibold text-ink">
                {formatCurrency(totalPaid)}
              </dd>
            </div>
          </dl>
        )}
      </div>

      <ButtonLink
        href={`${routes.apply}?amount=${amount}&term=${term}`}
        size="lg"
        className="mt-6 w-full"
      >
        Apply for {formatCurrency(amount, true)}
      </ButtonLink>
      <p className="mt-3 text-center text-xs text-muted">
        Based on a fixed {apr}% APR. Final approval depends on eligibility
        verification.
      </p>
    </div>
  );
}
