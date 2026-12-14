import { ButtonLink, Container } from "@/components/ui";
import { routes } from "@/config/site";

type CtaBannerProps = {
  title?: string;
  description?: string;
  ctaLabel?: string;
  href?: string;
};

export function CtaBanner({
  title = "Check your rate in 5 minutes.",
  description = "No impact to your credit score. No obligation to accept.",
  ctaLabel = "Start your application",
  href = routes.apply,
}: CtaBannerProps) {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-800 px-6 py-14 text-center sm:px-12">
          <div
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-accent-500/20 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-brand-500/40 blur-3xl"
            aria-hidden
          />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-brand-100">
            {description}
          </p>
          <ButtonLink
            href={href}
            variant="accent"
            size="lg"
            className="relative mt-8"
          >
            {ctaLabel}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
