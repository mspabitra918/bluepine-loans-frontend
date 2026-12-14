import { stats } from "@/data/content";
import { Container } from "@/components/ui";

export function StatsBar() {
  return (
    <section className="border-y border-line bg-white">
      <Container>
        <dl className="grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse px-4 py-8 text-center"
            >
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="text-3xl font-bold text-brand-800">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
