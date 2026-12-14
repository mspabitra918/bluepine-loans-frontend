import type { IconItem } from "@/data/content";
import { cn } from "@/lib/cn";

type FeatureCardProps = IconItem & {
  variant?: "card" | "plain";
  className?: string;
};

export function FeatureCard({
  icon: Icon,
  title,
  description,
  variant = "card",
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group",
        variant === "card" &&
          "rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5",
        className,
      )}
    >
      <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
        <Icon className="size-6" aria-hidden />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 leading-relaxed text-body">{description}</p>
    </div>
  );
}
