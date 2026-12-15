import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { legalPages, type LegalBlock, type LegalSlug } from "@/data/legal";
import { routes } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui";
import { PageHeader } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };

const isLegalSlug = (s: string): s is LegalSlug => Object.hasOwn(legalPages, s);

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isLegalSlug(slug)) return {};
  const doc = legalPages[slug];
  return buildMetadata({ title: doc.title, description: doc.description, path: `/legal/${slug}` });
}

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{block}</p>;
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-brand-600">
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  if (!isLegalSlug(slug)) notFound();
  const doc = legalPages[slug];

  return (
    <>
      <PageHeader eyebrow="Legal" title={doc.title} description={doc.description}>
        <p className="text-sm text-muted">Last updated {formatDate(doc.updated)}</p>
      </PageHeader>

      <section className="py-12 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="space-y-8 lg:sticky lg:top-24">
              <nav aria-label="Legal documents">
                <p className="text-sm font-semibold uppercase tracking-wider text-muted">Legal</p>
                <ul className="mt-3 space-y-1">
                  {(Object.keys(legalPages) as LegalSlug[]).map((s) => (
                    <li key={s}>
                      <Link
                        href={`/legal/${s}`}
                        aria-current={s === slug ? "page" : undefined}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-sm font-medium",
                          s === slug ? "bg-brand-50 text-brand-700" : "text-body hover:bg-wash hover:text-ink",
                        )}
                      >
                        {legalPages[s].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="On this page" className="hidden lg:block">
                <p className="text-sm font-semibold uppercase tracking-wider text-muted">On this page</p>
                <ul className="mt-3 space-y-2 border-l border-line">
                  {doc.sections.map((sec) => (
                    <li key={sec.id}>
                      <a href={`#${sec.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-body hover:border-brand-600 hover:text-brand-700">
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <article className="max-w-3xl lg:col-span-9">
            <p className="text-lg leading-relaxed text-body">{doc.intro}</p>
            {doc.sections.map((sec, i) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24 border-t border-line pt-8 mt-10">
                <h2 className="text-2xl font-bold text-ink">
                  <span className="mr-2 text-brand-600">{i + 1}.</span>
                  {sec.heading}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-body">
                  {sec.blocks.map((b, j) => (
                    <Block key={j} block={b} />
                  ))}
                </div>
              </section>
            ))}

            <div className="mt-12 rounded-2xl bg-wash p-6 text-sm text-body">
              Questions about this document?{" "}
              <Link href={routes.contact} className="font-semibold text-brand-700 hover:underline">
                Contact our support team
              </Link>
              .
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
