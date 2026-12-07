import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  theme?: "paper" | "night";
  id?: string;
  className?: string;
};

/** Mono eyebrow label above a section H2. */
export function SectionHeading({
  eyebrow,
  title,
  theme = "paper",
  id,
  className,
}: SectionHeadingProps) {
  const paper = theme === "paper";
  return (
    <div className={cn("mb-10 sm:mb-12", className)}>
      <p
        className={cn(
          "mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em]",
          paper ? "text-paper-text-faint" : "text-night-amber"
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[40px]",
          paper ? "font-tight text-paper-ink" : "font-grotesk text-night-text"
        )}
      >
        {title}
      </h2>
    </div>
  );
}
