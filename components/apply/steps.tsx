"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatCurrency, loanSummary } from "@/lib/loan";
import { Checkbox, ChoiceGroup, DigitsInput, Field, NumberInput, SelectInput, TextInput, ErrorText } from "./fields";
import {
  ACCOUNT_AGES,
  ACCOUNT_TYPES,
  BALANCE_BANDS,
  EMPLOYED_STATUSES,
  EMPLOYMENT_STATUSES,
  HOUSING_STATUSES,
  INCOME_SOURCES,
  LOAN_PURPOSES,
  LOAN_TERMS,
  MONTHS,
  PAY_FREQUENCIES,
  US_STATES,
  labelOf,
} from "./options";
import { AMOUNT_STEP, MAX_AMOUNT, MIN_AMOUNT, type ApplicationFormData, type FieldOf, type Section } from "./types";
import { localToday, type Errors } from "./validation";

export type StepProps<S extends Section> = {
  value: ApplicationFormData[S];
  errors: Errors;
  set: <K extends FieldOf<S>>(field: K, value: ApplicationFormData[S][K]) => void;
};

const grid2 = "grid gap-5 sm:grid-cols-2";

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-5">
      <h3 className="border-b border-line pb-2 text-sm font-semibold uppercase tracking-wider text-muted">{title}</h3>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function LoanStep({ value, errors, set }: StepProps<"loan">) {
  const { apr } = siteConfig.loan;
  const amount = Number.isFinite(value.amount) ? value.amount : MIN_AMOUNT;
  const { monthly, totalPaid } = loanSummary(amount, apr, value.loanTerm);
  const fill = ((amount - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100;

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="loan-amount" className="text-sm font-medium text-ink">
            How much would you like to borrow?
          </label>
          <output htmlFor="loan-amount" className="text-3xl font-bold text-ink">
            {formatCurrency(amount, true)}
          </output>
        </div>
        <input
          id="loan-amount"
          type="range"
          min={MIN_AMOUNT}
          max={MAX_AMOUNT}
          step={AMOUNT_STEP}
          value={amount}
          onChange={(e) => set("amount", Number(e.target.value))}
          aria-invalid={!!errors.amount}
          className="range-brand mt-4 w-full"
          style={{ "--fill": `${fill}%` } as React.CSSProperties}
        />
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>{formatCurrency(MIN_AMOUNT, true)}</span>
          <span>{formatCurrency(MAX_AMOUNT, true)}</span>
        </div>
        <ErrorText id="loan-amount" error={errors.amount} />
      </div>

      <ChoiceGroup
        id="loan-loanTerm"
        label="Repayment term"
        columns={4}
        value={value.loanTerm}
        options={LOAN_TERMS}
        onChange={(v) => set("loanTerm", v)}
        error={errors.loanTerm}
      />

      <div className={grid2}>
        <SelectInput
          id="loan-purpose"
          label="What’s the loan for?"
          value={value.purpose}
          options={LOAN_PURPOSES}
          onChange={(v) => set("purpose", v)}
          error={errors.purpose}
        />
        {value.purpose === "other" && (
          <TextInput
            id="loan-otherPurpose"
            label="Describe the purpose"
            maxLength={120}
            value={value.otherPurpose}
            onChange={(v) => set("otherPurpose", v)}
            error={errors.otherPurpose}
          />
        )}
      </div>

      <div className="rounded-2xl bg-brand-50 p-5 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-body">Estimated monthly payment</p>
          <p className="mt-1 text-3xl font-bold text-brand-800">
            {formatCurrency(monthly)}
            <span className="text-base font-medium text-body">/mo</span>
          </p>
        </div>
        <p className="mt-3 text-sm text-body sm:mt-0 sm:text-right">
          {value.loanTerm} payments · {formatCurrency(totalPaid)} total
          <br />
          <span className="text-xs text-muted">Estimate at a fixed {apr}% APR. Final terms depend on approval.</span>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function PersonalStep({ value: p, errors, set }: StepProps<"personal">) {
  return (
    <div className="space-y-10">
      <Group title="Contact">
        <div className={grid2}>
          <TextInput id="personal-firstName" label="First name" autoComplete="given-name" value={p.firstName} onChange={(v) => set("firstName", v)} error={errors.firstName} />
          <TextInput id="personal-lastName" label="Last name" autoComplete="family-name" value={p.lastName} onChange={(v) => set("lastName", v)} error={errors.lastName} />
          <TextInput id="personal-email" label="Email" type="email" autoComplete="email" value={p.email} onChange={(v) => set("email", v)} error={errors.email} hint="We’ll send your application ID here." />
          <DigitsInput id="personal-phone" label="Mobile phone" type="tel" autoComplete="tel-national" format="phone" maxDigits={10} placeholder="(555) 555-5555" value={p.phone} onChange={(v) => set("phone", v)} error={errors.phone} />
        </div>
      </Group>

      <Group title="Identity">
        <fieldset aria-describedby={errors.dob ? "personal-dob-error" : undefined}>
          <legend className="text-sm font-medium text-ink">Date of birth</legend>
          <div className="grid grid-cols-[2fr_1fr_1.3fr] gap-3">
            <SelectInput id="personal-dobMonth" label="Month" value={p.dobMonth} options={MONTHS} placeholder="Month" autoComplete="bday-month" onChange={(v) => set("dobMonth", v)} error={errors.dob ? " " : undefined} className="[&>label]:sr-only [&>p]:hidden" />
            <DigitsInput id="personal-dobDay" label="Day" placeholder="DD" maxDigits={2} autoComplete="bday-day" value={p.dobDay} onChange={(v) => set("dobDay", v)} error={errors.dob ? " " : undefined} className="[&>label]:sr-only [&>p]:hidden" />
            <DigitsInput id="personal-dobYear" label="Year" placeholder="YYYY" maxDigits={4} autoComplete="bday-year" value={p.dobYear} onChange={(v) => set("dobYear", v)} error={errors.dob ? " " : undefined} className="[&>label]:sr-only [&>p]:hidden" />
          </div>
          <ErrorText id="personal-dob" error={errors.dob} />
        </fieldset>

        <div className={grid2}>
          <DigitsInput id="personal-ssn" label="Social Security number" format="ssn" maxDigits={9} sensitive autoComplete="off" placeholder="123-45-6789" value={p.ssn} onChange={(v) => set("ssn", v)} error={errors.ssn} hint="Encrypted and used only to verify your identity and credit." />
          <div />
          <TextInput id="personal-dlNumber" label="Driver’s license or state ID number" autoComplete="off" maxLength={30} value={p.dlNumber} onChange={(v) => set("dlNumber", v.toUpperCase())} error={errors.dlNumber} />
          <SelectInput id="personal-dlState" label="Issuing state" value={p.dlState} options={US_STATES} onChange={(v) => set("dlState", v)} error={errors.dlState} />
        </div>
      </Group>

      <Group title="Home address">
        <div className={grid2}>
          <TextInput id="personal-streetAddress" label="Street address" autoComplete="address-line1" value={p.streetAddress} onChange={(v) => set("streetAddress", v)} error={errors.streetAddress} />
          <TextInput id="personal-addressLine2" label="Apt, suite, unit" optional autoComplete="address-line2" value={p.addressLine2} onChange={(v) => set("addressLine2", v)} />
        </div>
        <div className="grid gap-5 sm:grid-cols-[2fr_1.5fr_1fr]">
          <TextInput id="personal-city" label="City" autoComplete="address-level2" value={p.city} onChange={(v) => set("city", v)} error={errors.city} />
          <SelectInput id="personal-state" label="State" autoComplete="address-level1" value={p.state} options={US_STATES} onChange={(v) => set("state", v)} error={errors.state} />
          <DigitsInput id="personal-zip" label="ZIP code" autoComplete="postal-code" maxDigits={5} value={p.zip} onChange={(v) => set("zip", v)} error={errors.zip} />
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <NumberInput id="personal-yearsAtAddress" label="Years at this address" min={0} max={99} value={p.yearsAtAddress} onChange={(v) => set("yearsAtAddress", v)} error={errors.yearsAtAddress} />
          <SelectInput id="personal-housingStatus" label="Housing" value={p.housingStatus} options={HOUSING_STATUSES} onChange={(v) => set("housingStatus", v)} error={errors.housingStatus} />
          <NumberInput id="personal-monthlyHousingCost" label="Monthly rent / mortgage" prefix="$" min={0} value={p.monthlyHousingCost} onChange={(v) => set("monthlyHousingCost", v)} error={errors.monthlyHousingCost} />
        </div>
      </Group>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function EmploymentStep({ value: em, errors, set }: StepProps<"employment">) {
  const employed = EMPLOYED_STATUSES.includes(em.employmentStatus);
  const selfEmployed = em.employmentStatus === "self_employed";

  const setStatus = (status: string) => {
    set("employmentStatus", status);
    if (!EMPLOYED_STATUSES.includes(status)) {
      // Don't submit stale employer details for statuses that have none.
      set("employerName", "");
      set("jobTitle", "");
      set("employmentLengthMo", NaN);
      set("employerPhone", "");
    }
  };

  return (
    <div className="space-y-10">
      <Group title="Employment">
        <SelectInput id="employment-employmentStatus" label="Employment status" value={em.employmentStatus} options={EMPLOYMENT_STATUSES} onChange={setStatus} error={errors.employmentStatus} />
        {employed && (
          <div className={grid2}>
            <TextInput id="employment-employerName" label={selfEmployed ? "Business name" : "Employer name"} autoComplete="organization" value={em.employerName} onChange={(v) => set("employerName", v)} error={errors.employerName} />
            <TextInput id="employment-jobTitle" label="Job title" autoComplete="organization-title" value={em.jobTitle} onChange={(v) => set("jobTitle", v)} error={errors.jobTitle} />
            <NumberInput id="employment-employmentLengthMo" label="Months in this job" min={0} max={720} value={em.employmentLengthMo} onChange={(v) => set("employmentLengthMo", v)} error={errors.employmentLengthMo} hint="e.g. 2 years = 24" />
            <DigitsInput id="employment-employerPhone" label={selfEmployed ? "Business phone" : "Employer phone"} type="tel" format="phone" maxDigits={10} placeholder="(555) 555-5555" value={em.employerPhone} onChange={(v) => set("employerPhone", v)} error={errors.employerPhone} />
          </div>
        )}
      </Group>

      <Group title="Income">
        <ChoiceGroup id="employment-payFrequency" label="How often are you paid?" columns={4} value={em.payFrequency} options={PAY_FREQUENCIES} onChange={(v) => set("payFrequency", v)} error={errors.payFrequency} />
        <div className="grid gap-5 sm:grid-cols-3">
          <TextInput id="employment-nextPayDate" label="Next pay date" type="date" min={localToday()} value={em.nextPayDate} onChange={(v) => set("nextPayDate", v)} error={errors.nextPayDate} />
          <Field id="employment-netMonthlyIncome" label="Monthly take-home pay" error={errors.netMonthlyIncome} hint="After taxes and deductions.">
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 mt-1.5 flex items-center pl-4 text-muted">$</span>
              <input
                id="employment-netMonthlyIncome"
                inputMode="decimal"
                placeholder="3500"
                value={em.netMonthlyIncome}
                onChange={(e) => set("netMonthlyIncome", e.target.value.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1"))}
                aria-invalid={!!errors.netMonthlyIncome}
                aria-describedby={errors.netMonthlyIncome ? "employment-netMonthlyIncome-error" : "employment-netMonthlyIncome-hint"}
                className={`mt-1.5 block w-full rounded-xl border bg-white py-3 pl-8 pr-4 text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-600/30 ${errors.netMonthlyIncome ? "border-red-400" : "border-line focus:border-brand-600"}`}
              />
            </div>
          </Field>
          <SelectInput id="employment-incomeSource" label="Main income source" value={em.incomeSource} options={INCOME_SOURCES} onChange={(v) => set("incomeSource", v)} error={errors.incomeSource} />
        </div>
      </Group>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function BankingStep({ value: b, errors, set }: StepProps<"banking">) {
  return (
    <div className="space-y-10">
      <Group title="Deposit account">
        <p className="-mt-2 text-sm text-body">
          Approved funds are deposited here, and payments are drawn from this account. Use an account in your own name.
        </p>
        <div className={grid2}>
          <TextInput id="banking-bankName" label="Bank name" value={b.bankName} onChange={(v) => set("bankName", v)} error={errors.bankName} />
          <ChoiceGroup id="banking-accountType" label="Account type" value={b.accountType} options={ACCOUNT_TYPES} onChange={(v) => set("accountType", v)} error={errors.accountType} />
          <DigitsInput id="banking-routingNumber" label="Routing number" maxDigits={9} autoComplete="off" value={b.routingNumber} onChange={(v) => set("routingNumber", v)} error={errors.routingNumber} hint="The 9-digit number at the bottom left of a check." />
          <div />
          <DigitsInput id="banking-accountNumber" label="Account number" maxDigits={17} sensitive autoComplete="off" value={b.accountNumber} onChange={(v) => set("accountNumber", v)} error={errors.accountNumber} />
          <DigitsInput id="banking-confirmAccountNumber" label="Confirm account number" maxDigits={17} sensitive autoComplete="off" onPaste={(e) => e.preventDefault()} value={b.confirmAccountNumber} onChange={(v) => set("confirmAccountNumber", v)} error={errors.confirmAccountNumber} />
        </div>
      </Group>

      <Group title="Account history">
        <div className={grid2}>
          <SelectInput id="banking-accountAge" label="How long have you had this account?" value={b.accountAge} options={ACCOUNT_AGES} onChange={(v) => set("accountAge", v)} error={errors.accountAge} />
          <SelectInput id="banking-currentBalanceBand" label="Current balance (approx.)" value={b.currentBalanceBand} options={BALANCE_BANDS} onChange={(v) => set("currentBalanceBand", v)} error={errors.currentBalanceBand} />
        </div>
        <ChoiceGroup<boolean>
          id="banking-directDeposit"
          label="Is your income direct-deposited into this account?"
          value={b.directDeposit}
          options={[
            { value: true, label: "Yes" },
            { value: false, label: "No" },
          ]}
          onChange={(v) => set("directDeposit", v)}
          error={errors.directDeposit}
          className="sm:max-w-md"
        />
      </Group>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const mask = (s: string, keep = 4) => (s ? `•••• ${s.slice(-keep)}` : "—");
const phoneFmt = (d: string) => (d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d || "—");
const dateFmt = (iso: string) =>
  iso ? new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";

function Summary({
  title,
  onEdit,
  rows,
}: {
  title: string;
  onEdit: () => void;
  rows: [string, React.ReactNode][];
}) {
  return (
    <div className="rounded-2xl border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <h3 className="font-semibold text-ink">{title}</h3>
        <button type="button" onClick={onEdit} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold text-brand-700 hover:bg-brand-50">
          <Pencil className="size-3.5" aria-hidden /> Edit<span className="sr-only"> {title}</span>
        </button>
      </div>
      <dl className="grid gap-x-6 gap-y-3 p-5 text-sm sm:grid-cols-2">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="text-muted">{k}</dt>
            <dd className="font-medium text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ReviewStep({
  data,
  errors,
  set,
  goTo,
}: {
  data: ApplicationFormData;
  errors: Errors;
  set: StepProps<"consent">["set"];
  goTo: (section: Section) => void;
}) {
  const { loan, personal: p, employment: em, banking: b, consent: c } = data;
  const employed = EMPLOYED_STATUSES.includes(em.employmentStatus);
  const link = "font-semibold text-brand-700 underline underline-offset-2";

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Summary
          title="Loan"
          onEdit={() => goTo("loan")}
          rows={[
            ["Amount", formatCurrency(loan.amount, true)],
            ["Term", labelOf(LOAN_TERMS, loan.loanTerm)],
            ["Purpose", loan.purpose === "other" ? `Other: ${loan.otherPurpose}` : labelOf(LOAN_PURPOSES, loan.purpose)],
          ]}
        />
        <Summary
          title="About you"
          onEdit={() => goTo("personal")}
          rows={[
            ["Name", `${p.firstName} ${p.lastName}`],
            ["Email", p.email],
            ["Phone", phoneFmt(p.phone)],
            ["Date of birth", `${labelOf(MONTHS, p.dobMonth)} ${Number(p.dobDay)}, ${p.dobYear}`],
            ["SSN", `•••-••-${p.ssn.slice(-4)}`],
            ["ID", `${p.dlNumber} (${p.dlState})`],
            ["Address", [p.streetAddress, p.addressLine2, `${p.city}, ${p.state} ${p.zip}`].filter(Boolean).join(", ")],
            ["Housing", `${labelOf(HOUSING_STATUSES, p.housingStatus)} · ${formatCurrency(p.monthlyHousingCost || 0, true)}/mo`],
          ]}
        />
        <Summary
          title="Income"
          onEdit={() => goTo("employment")}
          rows={[
            ["Status", labelOf(EMPLOYMENT_STATUSES, em.employmentStatus)],
            ...(employed
              ? ([
                  ["Employer", `${em.employerName} · ${em.jobTitle}`],
                  ["Time in job", `${em.employmentLengthMo} months`],
                ] as [string, string][])
              : []),
            ["Take-home pay", `${formatCurrency(Number(em.netMonthlyIncome) || 0)}/mo`],
            ["Paid", `${labelOf(PAY_FREQUENCIES, em.payFrequency)} · next ${dateFmt(em.nextPayDate)}`],
            ["Income source", labelOf(INCOME_SOURCES, em.incomeSource)],
          ]}
        />
        <Summary
          title="Bank account"
          onEdit={() => goTo("banking")}
          rows={[
            ["Bank", `${b.bankName} · ${labelOf(ACCOUNT_TYPES, b.accountType)}`],
            ["Routing", b.routingNumber],
            ["Account", mask(b.accountNumber)],
            ["Direct deposit", b.directDeposit ? "Yes" : "No"],
          ]}
        />
      </div>

      <fieldset className="space-y-3">
        <legend className="mb-3 text-lg font-semibold text-ink">Agreements</legend>
        <Checkbox id="consent-esign" checked={c.esign} onChange={(v) => set("esign", v)} error={errors.esign}>
          I agree to receive disclosures and sign documents electronically under the{" "}
          <Link href="/legal/e-sign-consent" target="_blank" className={link}>E-Sign Consent</Link>.
        </Checkbox>
        <Checkbox id="consent-privacy" checked={c.privacy} onChange={(v) => set("privacy", v)} error={errors.privacy}>
          I have read and agree to the{" "}
          <Link href="/legal/terms-of-service" target="_blank" className={link}>Terms of Service</Link> and{" "}
          <Link href="/legal/privacy-policy" target="_blank" className={link}>Privacy Policy</Link>.
        </Checkbox>
        <Checkbox id="consent-creditPull" checked={c.creditPull} onChange={(v) => set("creditPull", v)} error={errors.creditPull}>
          I authorize {siteConfig.name} and its partners to obtain my consumer credit report and verify the
          information in this application, including my identity, income and bank account.
        </Checkbox>
        <Checkbox id="consent-tcpa" checked={c.tcpa} onChange={(v) => set("tcpa", v)}>
          <span className="font-medium text-ink">Optional:</span> I agree that {siteConfig.name} may contact me at the
          number provided, including by autodialed calls and text messages, about my application and offers. Consent
          isn’t a condition of any loan. Message and data rates may apply; reply STOP to opt out.
        </Checkbox>
      </fieldset>
    </div>
  );
}
