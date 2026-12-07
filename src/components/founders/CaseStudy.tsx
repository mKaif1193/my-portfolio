import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { FadeIn } from "@/components/site/FadeIn";

export function CaseStudy() {
  const cs = DATA.caseStudy;
  // Plain string types, so filled-in values type-check as well as empty ones.
  const quote: string = cs.quote;
  const quoteAuthor: string = cs.quoteAuthor;
  const columns: { label: string; text: string; number?: string }[] = [
    { label: "The problem", text: cs.problem },
    { label: "What I built", text: cs.built },
    { label: "The result", text: cs.result, number: cs.resultNumber },
  ];

  return (
    <section
      id="case"
      aria-labelledby="case-title"
      className="scroll-mt-6 pt-20 sm:pt-24"
    >
      <Container theme="night">
        <FadeIn>
          <article className="rounded-2xl border border-night-border bg-night-surface p-6 sm:p-12">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-night-amber">
              Case study
            </p>
            <h2
              id="case-title"
              className="mt-3 max-w-[30ch] text-balance font-grotesk text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-night-text sm:text-[40px]"
            >
              {cs.title}
            </h2>

            <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-8">
              {columns.map((col) => (
                <div key={col.label}>
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-night-text-muted">
                    {col.label}
                  </h3>
                  <p className="mt-3 text-base leading-[1.65] text-night-text">
                    {col.text}
                  </p>
                  {col.number ? (
                    <p className="mt-3 font-grotesk text-lg font-semibold text-night-amber">
                      {col.number}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>

            {/* Hidden until a real quote from the owner is added. */}
            {quote ? (
              <figure className="mt-10 flex flex-col gap-3 border-t border-night-border pt-8 sm:flex-row sm:items-center sm:justify-between">
                <blockquote className="text-lg italic text-night-text">
                  {quote}
                </blockquote>
                {quoteAuthor ? (
                  <figcaption className="text-sm text-night-text-muted">
                    {quoteAuthor}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}
          </article>
        </FadeIn>
      </Container>
    </section>
  );
}
