import { DATA } from "@/data/Resume";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FadeIn } from "@/components/site/FadeIn";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="scroll-mt-6 pt-20 sm:pt-24"
    >
      <Container theme="night">
        <SectionHeading
          theme="night"
          id="process-title"
          eyebrow="Process"
          title="How a project runs"
        />
        <FadeIn>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-6 gap-y-10">
            {DATA.founders.process.map((step, i) => (
              <li
                key={step.step}
                className={cn(
                  "border-t-2 pt-5",
                  i === 0 ? "border-night-amber" : "border-night-border"
                )}
              >
                <p
                  className={cn(
                    "font-mono text-xs font-medium uppercase tracking-[0.08em]",
                    i === 0 ? "text-night-amber" : "text-night-text-muted"
                  )}
                >
                  {String(i + 1).padStart(2, "0")} · {step.step}
                </p>
                <h3 className="mt-3 font-grotesk text-lg font-semibold text-night-text">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-[1.6] text-night-text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </FadeIn>
      </Container>
    </section>
  );
}
