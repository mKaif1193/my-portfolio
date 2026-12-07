import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { ButtonLink } from "@/components/site/Button";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-paper-border bg-paper-bg/[0.92] backdrop-blur-sm">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 py-2 md:h-16 md:flex-nowrap md:py-0">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-tight text-lg font-bold text-paper-ink"
        >
          {DATA.name}
        </a>

        <nav
          aria-label="Main"
          className="order-last -mx-2 w-full md:order-none md:mx-0 md:w-auto"
        >
          <ul className="flex flex-wrap gap-x-1 md:gap-x-4">
            {DATA.home.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center px-2 text-sm text-paper-text-muted transition-colors hover:text-paper-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink
          href={DATA.resumeUrl}
          variant="outline"
          className="h-11 px-4 text-sm md:h-12 md:px-[22px] md:text-[15px]"
        >
          Resume (PDF)
        </ButtonLink>
      </Container>
    </header>
  );
}
