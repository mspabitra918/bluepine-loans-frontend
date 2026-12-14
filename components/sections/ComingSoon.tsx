import { ArrowLeft } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";
import { routes } from "@/config/site";

/** Placeholder for routes whose backend flow is not wired up yet. */
export function ComingSoon({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="bg-hero">
      <Container size="md" className="py-24 text-center sm:py-32">
        <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-body">{description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={routes.home} variant="secondary">
            <ArrowLeft className="size-4" /> Back to home
          </ButtonLink>
          <ButtonLink href={routes.contact}>Contact support</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
