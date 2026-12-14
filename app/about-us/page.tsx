import { routes, siteConfig } from "@/config/site";
import { companyValues, stats } from "@//data/content";
import { buildMetadata } from "@/lib/metadata";
import { Section, SectionHeading } from "@/components/ui";
import {
  CtaBanner,
  FeatureGrid,
  PageHeader,
  StatsBar,
} from "@/components/sections";

export const metadata = buildMetadata({
  title: "About Us",
  description: `${siteConfig.name} is modernizing loan access for responsible borrowers across the US.`,
  path: routes.about,
});

const milestones = [
  {
    year: "2019",
    text: "Founded with a goal of replacing paperwork-heavy lending with a clear online flow.",
  },
  {
    year: "2021",
    text: "Launched instant bank verification, cutting average review time to minutes.",
  },
  { year: "2023", text: "Expanded service to borrowers nationwide." },
  { year: "2025", text: `Surpassed ${stats[0].value} in loans funded.` },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Modernizing loan access for responsible borrowers."
        description={`${siteConfig.name} was built to replace long lines and tedious paperwork with a clear 3-step online flow. Based in ${siteConfig.contact.address.city}, ${siteConfig.contact.address.state}, we serve borrowers nationwide with secure technology, fair terms, and rapid disbursement.`}
      />
      <StatsBar />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Our mission"
            title="Borrowing should be clear, fast, and fair."
          />
          <div className="space-y-5 text-lg leading-relaxed text-body">
            <p>
              Unexpected expenses don&apos;t wait for a convenient moment. We
              believe getting help shouldn&apos;t mean hidden fees, confusing
              terms, or days of back-and-forth paperwork.
            </p>
            <p>
              That&apos;s why every offer shows your APR, monthly payment, and
              total cost upfront — before you commit to anything. No origination
              fees. No prepayment penalties. Just a straightforward loan.
            </p>
          </div>
        </div>
      </Section>

      <FeatureGrid
        tone="wash"
        eyebrow="What we value"
        title="The principles behind every loan"
        items={companyValues}
        columns={3}
      />

      <Section>
        <SectionHeading eyebrow="Our story" title="Milestones" />
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m) => (
            <li key={m.year} className="border-l-2 border-accent-500 pl-5">
              <p className="text-2xl font-bold text-brand-800">{m.year}</p>
              <p className="mt-2 leading-relaxed text-body">{m.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBanner />
    </>
  );
}
