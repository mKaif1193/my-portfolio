import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";

export function StatsStrip() {
  return (
    <section aria-label="At a glance" className="border-y border-paper-border bg-paper-surface">
      <Container>
        {/* gap-px over a border-colored background draws the dividing lines */}
        <dl className="grid grid-cols-1 gap-px bg-paper-border sm:grid-cols-2 lg:grid-cols-4">
          {DATA.home.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end gap-1 bg-paper-surface px-1 py-6 sm:px-6"
            >
              <dt className="text-sm text-paper-text-muted">{stat.label}</dt>
              <dd className="font-tight text-[28px] font-bold leading-tight text-paper-ink">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
