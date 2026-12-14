import { Lock, Search, Zap } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";
import { formatCurrency } from "@/lib/loan";
import { LoanEstimator } from "./LoanEstimator";
import { routes, siteConfig } from "@/config/site";

const trustPoints = [
  { icon: Lock, label: "256-bit encryption" },
  { icon: Search, label: "Soft credit check" },
  { icon: Zap, label: "24–48 hr funding" },
];

export function Hero() {
  const { minAmount, maxAmount } = siteConfig.loan;
  return (
    <section className="bg-hero">
      <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-brand-700">
            <span className="size-2 rounded-full bg-accent-500" aria-hidden />
            Personal loans · {formatCurrency(minAmount, true)} –{" "}
            {formatCurrency(maxAmount, true)}
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Fast personal loans for{" "}
            <span className="text-brand-700">unexpected expenses</span>,
            nationwide.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
            {siteConfig.name} provides secure funding across the US for auto
            repairs, emergencies, major purchases, and rent. Check your rate in
            minutes with no hidden fees, and receive funds typically within 24
            to 48 hours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={routes.apply} size="lg">
              Check Your Rate
            </ButtonLink>
            <ButtonLink href={routes.howItWorks} variant="secondary" size="lg">
              How it works
            </ButtonLink>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {trustPoints.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-sm font-medium text-body"
              >
                <Icon className="size-4 text-brand-600" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <LoanEstimator className="lg:ml-auto lg:max-w-md" />
      </Container>
    </section>
  );
}
