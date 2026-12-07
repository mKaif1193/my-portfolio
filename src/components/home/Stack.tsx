import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FadeIn } from "@/components/site/FadeIn";

export function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="scroll-mt-28 pt-20 sm:pt-24 md:scroll-mt-16"
    >
      <Container>
        <SectionHeading
          id="stack-title"
          eyebrow="Stack"
          title="What I use every day"
        />
        <FadeIn>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
            {DATA.home.stack.map((group) => (
              <li
                key={group.title}
                className="rounded-[14px] border border-paper-border bg-paper-surface p-6"
              >
                <h3 className="font-tight text-lg font-semibold text-paper-ink">
                  {group.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-paper-text-muted">
                  {group.tools}
                </p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </Container>
    </section>
  );
}
