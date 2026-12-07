import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FadeIn } from "@/components/site/FadeIn";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-6 pt-20 sm:pt-24"
    >
      <Container theme="night">
        <SectionHeading
          theme="night"
          id="services-title"
          eyebrow="Services"
          title="What I build"
        />
        <FadeIn>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
            {DATA.founders.services.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="rounded-2xl border border-night-border bg-night-surface p-7"
              >
                <Icon
                  aria-hidden="true"
                  className="size-7 text-night-amber"
                  strokeWidth={1.75}
                />
                <h3 className="mt-5 font-grotesk text-xl font-semibold text-night-text">
                  {title}
                </h3>
                <p className="mt-2 text-base leading-[1.6] text-night-text-muted">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </Container>
    </section>
  );
}
