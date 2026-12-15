import { routes } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui";
import { ApplyWizard } from "@/components/apply/ApplyWizard";
import { LOAN_TERMS } from "@/components/apply/options";
import { AMOUNT_STEP, MAX_AMOUNT, MIN_AMOUNT } from "@/components/apply/types";

export const metadata = buildMetadata({
  title: "Apply",
  description: "Start your personal loan application. It takes about 10 minutes.",
  path: routes.apply,
});

const DEFAULT_AMOUNT = 10000;
const DEFAULT_TERM = 36;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** Accept ?amount=&term= from the estimator, snapped to what the backend allows. */
function initialValues(amountParam?: string, termParam?: string) {
  const rawAmount = Number(amountParam);
  const amount = Number.isFinite(rawAmount)
    ? Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, Math.round(rawAmount / AMOUNT_STEP) * AMOUNT_STEP))
    : DEFAULT_AMOUNT;

  const rawTerm = Number(termParam);
  const term = Number.isFinite(rawTerm)
    ? LOAN_TERMS.reduce((best, t) => (Math.abs(t.value - rawTerm) < Math.abs(best - rawTerm) ? t.value : best), LOAN_TERMS[0].value)
    : DEFAULT_TERM;

  return { amount: amountParam ? amount : DEFAULT_AMOUNT, term: termParam ? term : DEFAULT_TERM };
}

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { amount, term } = initialValues(first(sp.amount), first(sp.term));

  return (
    <section className="bg-hero">
      <Container size="md" className="py-12 sm:py-16">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Apply</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">Personal loan application</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-body">
            Five short steps, about 10 minutes. Have your ID and bank details handy.
          </p>
        </div>
        <ApplyWizard initialAmount={amount} initialTerm={term} />
      </Container>
    </section>
  );
}
