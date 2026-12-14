import { Container } from "@/components/ui";

type PageHeaderProps = { eyebrow: string; title: string; description?: string; children?: React.ReactNode };

/** Hero band used at the top of every inner page. */
export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="bg-hero border-b border-line">
      <Container className="py-16 sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}
