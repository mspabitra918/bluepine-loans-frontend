import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function Logo({
  inverse,
  className,
}: {
  inverse?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label={`${siteConfig.name} home`}
    >
      <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand-700 text-lg font-bold text-white shadow-sm">
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="currentColor"
          aria-hidden
        >
          <path d="M12 2 5 11h3.5L5 16h5v6h4v-6h5l-3.5-5H19L12 2Z" />
        </svg>
      </span>
      <span
        className={cn(
          "text-lg font-bold tracking-tight",
          inverse ? "text-white" : "text-ink",
        )}
      >
        Bluepine<span className="text-accent-500"> Loans</span>
      </span>
    </Link>
  );
}
