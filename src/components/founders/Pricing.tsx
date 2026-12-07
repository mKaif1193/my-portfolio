import { DATA } from "@/data/Resume";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FadeIn } from "@/components/site/FadeIn";

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="scroll-mt-6 pt-20 sm:pt-24"
    >
      <Container theme="night">
        <SectionHeading
          theme="night"
          id="pricing-title"
          eyebrow="Pricing"
          title="Ways to work together"
        />
        <FadeIn>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-5">
            {DATA.pricingPlans.map((plan) => {
              // An empty price in Resume.tsx shows "Ask for a quote".
              const price = DATA.pricing[plan.key] || "Ask for a quote";
              return (
                <li
                  key={plan.key}
                  className={cn(
                    "rounded-2xl border p-7",
                    plan.highlighted
                      ? "border-night-amber bg-night-amber-surface"
                      : "border-night-border bg-night-surface"
                  )}
                >
                  <h3 className="font-grotesk text-xl font-semibold text-night-text">
                    {plan.title}
                  </h3>
                  <p className="mt-4 font-grotesk text-[28px] font-bold leading-tight tracking-[-0.02em] text-night-amber">
                    {price}
                  </p>
                </li>
              );
            })}
          </ul>
        </FadeIn>
      </Container>
    </section>
  );
}
