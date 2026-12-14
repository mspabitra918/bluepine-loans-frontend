import { ClipboardList, Landmark, Wallet } from "lucide-react";
import { routes } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import {
  ButtonLink,
  FeatureCard,
  Section,
  SectionHeading,
} from "@/components/ui";
import { CtaBanner, PageHeader, ProcessSteps } from "@/components/sections";

export const metadata = buildMetadata({
  title: "How It Works",
  description:
    "Apply online in 3 simple steps: share your details, verify your bank securely, and receive funds in 24–48 hours.",
  path: routes.howItWorks,
});

const requirements = [
  {
    icon: ClipboardList,
    title: "Valid ID & SSN",
    description:
      "A government-issued ID and Social Security number to confirm your identity.",
  },
  {
    icon: Wallet,
    title: "Verifiable income",
    description: "Steady income from employment, self-employment, or benefits.",
  },
  {
    icon: Landmark,
    title: "Checking account",
    description:
      "An active US checking account in your name for verification and deposit.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="How it works"
        title="From application to funding in three clear steps"
        description="No branch visits, no paperwork piles. Check your rate with a soft credit inquiry and know exactly what to expect at every stage."
      >
        <ButtonLink href={routes.apply} size="lg">
          Check Your Rate
        </ButtonLink>
      </PageHeader>

      <Section>
        <ProcessSteps layout="timeline" />
      </Section>

      <Section tone="wash">
        <SectionHeading
          eyebrow="Before you start"
          title="What you'll need"
          description="Have these ready and most applicants finish in about 5 minutes."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {requirements.map((r) => (
            <FeatureCard key={r.title} {...r} />
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
