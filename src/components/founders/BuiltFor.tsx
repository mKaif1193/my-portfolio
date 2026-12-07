import { DATA } from "@/data/Resume";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";

export function BuiltFor() {
  return (
    <section aria-labelledby="built-for-label" className="border-y border-night-divider">
      <Container
        theme="night"
        className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-8"
      >
        <h2
          id="built-for-label"
          className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.08em] text-night-text-muted"
        >
          Built for
        </h2>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-3">
          {DATA.founders.builtFor.map((client, i) => (
            <li key={client.name} className="flex items-center gap-3">
              {i > 0 ? (
                <span aria-hidden="true" className="hidden text-night-text-faint sm:inline">
                  ·
                </span>
              ) : null}
              <span
                className={cn(
                  "font-grotesk text-base font-semibold",
                  client.placeholder
                    ? "font-mono text-sm font-normal text-night-text-muted"
                    : "text-night-text"
                )}
              >
                {client.name}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
