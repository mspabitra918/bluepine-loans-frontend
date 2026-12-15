import Link from "next/link";
import { routes } from "@/config/site";
import { faqs } from "@/data/content";
import { buildMetadata } from "@/lib/metadata";
import { Accordion, Container } from "@/components/ui";
import { CtaBanner, PageHeader } from "@/components/sections";

export const metadata = buildMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about applying, verification, funding, and repayment.",
  path: routes.faq,
});

const categories = Array.from(new Set(faqs.map((f) => f.category)));
const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Everything you need to know about borrowing with us. Can't find your answer? Our support team is happy to help."
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="FAQ categories" className="lg:sticky lg:top-24">
              <p className="text-sm font-semibold uppercase tracking-wider text-muted">
                Categories
              </p>
              <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col">
                {categories.map((c) => (
                  <li key={c}>
                    <a
                      href={`#${slug(c)}`}
                      className="block rounded-full border border-line px-4 py-2 text-sm font-medium text-body hover:border-brand-200 hover:text-brand-700 lg:rounded-xl lg:border-0 lg:px-3"
                    >
                      {c}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="space-y-12 lg:col-span-9">
            {categories.map((c) => (
              <div key={c} id={slug(c)} className="scroll-mt-24">
                <h2 className="mb-5 text-2xl font-bold text-ink">{c}</h2>
                <Accordion
                  items={faqs.filter((f) => f.category === c)}
                  defaultOpen={null}
                />
              </div>
            ))}
            <p className="text-body">
              Still have questions?{" "}
              <Link
                href={routes.contact}
                className="font-semibold text-brand-700 underline-offset-4 hover:underline"
              >
                Contact our support team
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
