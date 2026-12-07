import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FadeIn } from "@/components/site/FadeIn";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-28 pt-20 sm:pt-24 md:scroll-mt-16"
    >
      <Container>
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="Where I've worked"
        />
        <FadeIn>
          <ol className="border-t border-paper-border">
            {DATA.work.map((job) => (
              <li
                key={job.company}
                className="grid gap-1 border-b border-paper-border py-6 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6"
              >
                <p className="pt-0.5 font-mono text-[13px] text-paper-text-faint">
                  {job.period}
                </p>
                <div>
                  <h3 className="text-base font-semibold text-paper-ink">
                    {job.role}{" "}
                    <span className="font-normal text-paper-text-faint">
                      · {job.companyShort}
                    </span>
                  </h3>
                  <p className="mt-1 text-base leading-[1.6] text-paper-text-muted">
                    {job.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </FadeIn>
      </Container>
    </section>
  );
}
