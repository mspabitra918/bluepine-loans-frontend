import { CheckCircle2 } from "lucide-react";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/cn";

type ProcessStepsProps = { layout?: "grid" | "timeline" };

export function ProcessSteps({ layout = "grid" }: ProcessStepsProps) {
  return (
    <ol
      className={cn(
        layout === "grid" ? "grid gap-6 lg:grid-cols-3" : "relative space-y-8",
      )}
    >
      {processSteps.map((step, i) => (
        <li
          key={step.id}
          id={step.id}
          className={cn(
            "relative scroll-mt-24 rounded-2xl border border-line bg-white p-8",
            layout === "timeline" && "lg:grid lg:grid-cols-12 lg:gap-8",
          )}
        >
          <div className={cn(layout === "timeline" && "lg:col-span-4")}>
            <span className="inline-flex items-center rounded-full bg-brand-700 px-3 py-1 text-xs font-semibold text-white">
              Step {step.number}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-ink">
              {step.title}
            </h3>
          </div>
          <div className={cn(layout === "timeline" && "lg:col-span-8")}>
            <p
              className={cn(
                "mt-3 leading-relaxed text-body",
                layout === "timeline" && "lg:mt-0",
              )}
            >
              {step.description}
            </p>
            <ul className="mt-6 space-y-3">
              {step.substeps.map((sub, j) => (
                <li
                  key={sub}
                  className="flex items-center gap-3 text-sm font-medium text-ink"
                >
                  <CheckCircle2
                    className="size-5 text-accent-500"
                    aria-hidden
                  />
                  <span className="text-muted">
                    {i + 1}.{j + 1}
                  </span>
                  {sub}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
