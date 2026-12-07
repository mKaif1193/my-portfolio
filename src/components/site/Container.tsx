import { cn } from "@/lib/utils";

type ContainerProps = {
  theme?: "paper" | "night";
  className?: string;
  children: React.ReactNode;
};

/** Centered content column. 1120px on page A, 1160px on page B. */
export function Container({
  theme = "paper",
  className,
  children,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        theme === "paper" ? "max-w-paper" : "max-w-night",
        className
      )}
    >
      {children}
    </div>
  );
}
