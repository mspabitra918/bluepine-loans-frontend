import { Check, X } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { formatCurrency, loanSummary } from "@/lib/loan";
import { Section, SectionHeading } from "@/components/ui";
import { CtaBanner, LoanEstimator, PageHeader } from "@/components/sections";

export const metadata = buildMetadata({
  title: "Rates & Fees",
  description:
    "Clear, upfront personal loan pricing. No origination fees and no prepayment penalties.",
  path: routes.rates,
});

const { apr, minAmount, maxAmount, terms } = siteConfig.loan;

const overview = [
  { label: "Fixed APR", value: `${apr}%` },
  {
    label: "Loan amounts",
    value: `${formatCurrency(minAmount, true)} – ${formatCurrency(maxAmount, true)}`,
  },
  {
    label: "Repayment terms",
    value: `${terms[0]} – ${terms[terms.length - 1]} months`,
  },
  { label: "Origination fee", value: "$0" },
];

const fees: { name: string; charged: boolean; detail: string }[] = [
  {
    name: "Origination fee",
    charged: false,
    detail: "We never deduct a fee from your loan proceeds.",
  },
  {
    name: "Prepayment penalty",
    charged: false,
    detail: "Pay off early at any time at no extra cost.",
  },
  {
    name: "Application fee",
    charged: false,
    detail: "Checking your rate and applying are always free.",
  },
  {
    name: "Late payment fee",
    charged: true,
    detail:
      "May apply if a payment is more than 15 days past due, as permitted by state law.",
  },
  {
    name: "Returned payment fee",
    charged: true,
    detail:
      "May apply if a scheduled payment is returned by your bank, as permitted by state law.",
  },
];

const exampleAmount = 5000;
const exampleTerm = 36;
const exampleApr = apr;
const example = loanSummary(exampleAmount, exampleApr, exampleTerm);

export default function RatesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Rates & fees"
        title="Simple pricing. No surprises."
        description={`One fixed ${apr}% APR for every loan, disclosed before you sign. Here's everything you could pay — and everything you won't.`}
      />

      <Section>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overview.map((o) => (
            <div
              key={o.label}
              className="flex flex-col-reverse rounded-2xl border border-line bg-white p-6"
            >
              <dt className="mt-1 text-sm text-muted">{o.label}</dt>
              <dd className="text-2xl font-bold text-brand-800">{o.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="wash" id="calculator">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Payment calculator"
              title="Estimate your monthly payment"
              description={`Adjust the amount and term to see your monthly payment. Every loan has the same fixed ${apr}% APR — it never changes over the life of the loan.`}
            />
            <div className="mt-8 rounded-2xl border border-line bg-white p-6">
              <h3 className="font-semibold text-ink">Representative example</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                A {formatCurrency(exampleAmount, true)} loan with a{" "}
                {exampleTerm}-month term at {exampleApr}% APR would have{" "}
                {exampleTerm} monthly payments of{" "}
                {formatCurrency(example.monthly)}, for a total of{" "}
                {formatCurrency(example.totalPaid)} (
                {formatCurrency(example.totalInterest)} in interest).
              </p>
            </div>
          </div>
          <LoanEstimator
            detailed
            className="lg:ml-auto lg:w-full lg:max-w-md"
          />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Fee schedule"
          title="Every fee, in plain English"
        />
        <div className="mt-10 overflow-hidden rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-wash text-ink">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Fee
                </th>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Charged?
                </th>
                <th
                  scope="col"
                  className="hidden px-6 py-4 font-semibold sm:table-cell"
                >
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {fees.map((f) => (
                <tr key={f.name}>
                  <th scope="row" className="px-6 py-4 font-medium text-ink">
                    {f.name}
                    <p className="mt-1 font-normal text-body sm:hidden">
                      {f.detail}
                    </p>
                  </th>
                  <td className="px-6 py-4">
                    {f.charged ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-600">
                        <Check className="size-3.5" aria-hidden /> If applicable
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                        <X className="size-3.5" aria-hidden /> Never
                      </span>
                    )}
                  </td>
                  <td className="hidden px-6 py-4 text-body sm:table-cell">
                    {f.detail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-muted">
          All loans are subject to credit approval, verification, and state
          availability. Your loan agreement contains the full terms and
          conditions.
        </p>
      </Section>

      <CtaBanner
        title="See if you qualify"
        description="It takes about 5 minutes and won't affect your credit score."
        ctaLabel="Start your application"
      />
    </>
  );
}
