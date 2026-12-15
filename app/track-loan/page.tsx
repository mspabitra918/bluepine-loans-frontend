import { Clock, Mail, ShieldCheck } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui";
import { PageHeader } from "@/components/sections";
import { TrackLoanForm } from "@/components/track/TrackLoanForm";

export const metadata = buildMetadata({
  title: "Track Your Loan",
  description: "Check your loan application status with your application ID and email.",
  path: routes.track,
});

const tips = [
  {
    icon: Mail,
    title: "Where’s my application ID?",
    body: "It’s shown on the confirmation screen right after you submit, and in any confirmation email we send you.",
  },
  {
    icon: Clock,
    title: "How long does review take?",
    body: "Most applications get a decision within one business day once verification is complete.",
  },
  {
    icon: ShieldCheck,
    title: "Your details stay private",
    body: "Status lookups need both your ID and email, and never show your SSN or bank details.",
  },
];

export default async function TrackLoanPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await searchParams;
  const initialId = (Array.isArray(id) ? id[0] : id)?.replace(/\D/g, "").slice(0, 10) ?? "";

  return (
    <>
      <PageHeader
        eyebrow="Track your loan"
        title="Check your application status"
        description="Enter your application ID and the email you applied with to see where your loan stands."
      />
      <section className="bg-wash py-16 sm:py-20">
        <Container size="md">
          <TrackLoanForm initialId={initialId} />

          <ul className="mt-12 grid gap-4 sm:grid-cols-3">
            {tips.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-2xl border border-line bg-white p-5">
                <Icon className="size-5 text-brand-700" aria-hidden />
                <h3 className="mt-3 font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-body">{body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-body">
            Can’t find your ID? Call us at{" "}
            <a href={siteConfig.contact.phoneHref} className="font-semibold text-brand-700 hover:underline">
              {siteConfig.contact.phone}
            </a>{" "}
            ({siteConfig.contact.hours}).
          </p>
        </Container>
      </section>
    </>
  );
}
