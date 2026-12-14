import { cn } from "@/lib/cn";
import { Container } from "./Container";

type SectionProps = {
  id?: string;
  tone?: "white" | "wash" | "brand";
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
};

const tones = {
  white: "bg-white",
  wash: "bg-wash",
  brand: "bg-brand-900 text-white",
};

export function Section({
  id,
  tone = "white",
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 py-16 sm:py-24", tones[tone], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
