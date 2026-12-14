import { ArrowRight } from "lucide-react";
import {
  Accordion,
  ButtonLink,
  Section,
  SectionHeading,
} from "@/components/ui";
import {
  CtaBanner,
  FeatureGrid,
  Hero,
  ProcessSteps,
  StatsBar,
} from "@/components/sections";
import { benefits, faqs, solutions } from "@/data/content";
import { routes, siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />

      <FeatureGrid
        eyebrow="01 — Solutions"
        title="Quick funding for life's major expenses"
        description="Flexible personal loans tailored for critical individual and family needs."
        items={solutions}
      />

      <Section tone="wash">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="02 — Process"
            title="A transparent 3-step online lending process"
            description="We've streamlined the application so you know exactly what to expect at every stage."
          />
          <ButtonLink href={routes.howItWorks} variant="secondary">
            See the full process <ArrowRight className="size-4" />
          </ButtonLink>
        </div>
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </Section>

      <FeatureGrid
        eyebrow={`03 — Why ${siteConfig.name}`}
        title="Lending designed around the US borrower"
        items={benefits}
      />

      <Section tone="wash">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="04 — Questions"
              title="Common questions."
            />
            <ButtonLink href={routes.faq} variant="secondary" className="mt-8">
              View all questions <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
          <div className="lg:col-span-7">
            <Accordion items={faqs.slice(0, 4)} />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="05 — About"
            title="Modernizing loan access for responsible borrowers."
          />
          <div>
            <p className="text-lg leading-relaxed text-body">
              {siteConfig.name} was built to replace long lines and tedious
              paperwork with a clear 3-step online flow. Operating from{" "}
              {siteConfig.contact.address.city} to serve borrowers nationwide,
              we prioritize data security, fair terms, and rapid disbursement.
            </p>
            <ButtonLink
              href={routes.about}
              variant="ghost"
              className="mt-6 -ml-4"
            >
              Learn more about us <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
