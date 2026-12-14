import type { IconItem } from "@/data/content";
import { FeatureCard, Section, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/cn";

type FeatureGridProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: IconItem[];
  tone?: "white" | "wash";
  columns?: 3 | 4;
};

/** Generic heading + grid of icon cards. Used for solutions, benefits, values. */
export function FeatureGrid({
  id,
  eyebrow,
  title,
  description,
  items,
  tone = "white",
  columns = 4,
}: FeatureGridProps) {
  return (
    <Section id={id} tone={tone}>
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <div
        className={cn(
          "mt-12 grid gap-6 sm:grid-cols-2",
          columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {items.map((item) => (
          <FeatureCard key={item.title} {...item} />
        ))}
      </div>
    </Section>
  );
}
