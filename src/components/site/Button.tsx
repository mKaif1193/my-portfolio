import { cn } from "@/lib/utils";

const variants = {
  // Page A (light)
  ink: "bg-paper-ink text-paper-surface hover:bg-paper-text border border-paper-ink",
  outline:
    "border border-paper-border-strong bg-paper-surface text-paper-ink hover:border-paper-ink",
  // Inside the black contact block on page A
  light: "bg-paper-surface text-paper-ink border border-paper-surface hover:bg-paper-bg",
  "outline-on-ink":
    "border border-paper-surface/40 text-paper-surface hover:border-paper-surface hover:bg-paper-surface/5",
  // Page B (dark)
  amber:
    "bg-night-amber text-night-on-amber border border-night-amber hover:brightness-110",
  "night-outline":
    "border border-night-border text-night-text hover:border-night-text-muted",
  // Inside the amber CTA block on page B
  dark: "bg-night-on-amber text-night-text border border-night-on-amber hover:bg-night-surface",
  "outline-on-amber":
    "border border-night-on-amber/50 text-night-on-amber hover:border-night-on-amber hover:bg-night-on-amber/5",
} as const;

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof variants;
  /** "md" is 48px tall (page A). "lg" is 52px tall (page B main CTAs). */
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

const night = new Set(["amber", "night-outline", "dark", "outline-on-amber"]);

/** A link styled as a button. Opens external links in a new tab. */
export function ButtonLink({
  href,
  variant = "ink",
  size = "md",
  className,
  children,
}: ButtonLinkProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap px-[22px] text-[15px] font-semibold transition-colors",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        night.has(variant)
          ? "rounded-[10px] focus-visible:outline-night-amber"
          : "rounded-lg focus-visible:outline-paper-accent",
        size === "lg" ? "h-[52px]" : "h-12",
        variants[variant],
        className
      )}
    >
      {children}
    </a>
  );
}
