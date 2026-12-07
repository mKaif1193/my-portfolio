import Image from "next/image";
import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { ButtonLink } from "@/components/site/Button";

const socialLinks = [
  DATA.contact.social.GitHub,
  DATA.contact.social.LinkedIn,
  DATA.contact.social.X,
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-20 pt-14 sm:pt-20">
      <Container className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-paper-border-strong bg-paper-surface px-3 py-1.5 font-mono text-xs text-paper-text-muted">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-paper-success"
            />
            {DATA.home.badge}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-balance font-tight text-[40px] font-bold leading-[1.04] tracking-[-0.03em] text-paper-ink sm:text-[60px]"
          >
            {DATA.home.headline}
          </h1>

          <p className="mt-6 max-w-[60ch] text-[19px] leading-[1.6] text-paper-text-muted">
            {DATA.home.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#work" variant="ink">
              See my work
            </ButtonLink>
            <ButtonLink href={`mailto:${DATA.contact.email}`} variant="outline">
              {DATA.contact.email}
            </ButtonLink>
          </div>
        </div>

        <aside
          aria-label="Quick facts"
          className="rounded-2xl border border-paper-border bg-paper-surface p-6"
        >
          <div className="flex items-center gap-4">
            <Image
              src={DATA.avatarUrl}
              alt={`Photo of ${DATA.name}`}
              width={72}
              height={72}
              priority
              className="size-[72px] rounded-full border border-paper-border object-cover"
              style={{ objectPosition: "50% 30%" }}
            />
            <div>
              <p className="font-tight text-lg font-semibold text-paper-ink">
                {DATA.name}
              </p>
              <p className="text-sm text-paper-text-muted">{DATA.role}</p>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
            {DATA.home.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper-text-faint">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-[15px] font-medium text-paper-text">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 flex flex-wrap gap-x-5 border-t border-paper-border pt-3">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-medium text-paper-accent underline-offset-4 hover:underline"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </Container>
    </section>
  );
}
