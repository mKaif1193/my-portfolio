import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { ButtonLink } from "@/components/site/Button";
import { bookHref } from "./links";

export function Header() {
  return (
    <header>
      <Container
        theme="night"
        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 lg:flex-nowrap"
      >
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-3 font-grotesk text-base font-semibold text-night-text"
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-lg bg-night-amber font-grotesk text-sm font-bold text-night-on-amber"
          >
            {DATA.initials}
          </span>
          {DATA.name}
        </a>

        <nav
          aria-label="Main"
          className="order-last -mx-2 w-full lg:order-none lg:mx-0 lg:w-auto"
        >
          <ul className="flex flex-wrap gap-x-1 lg:gap-x-4">
            {DATA.founders.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center px-2 text-sm text-night-text-muted transition-colors hover:text-night-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink
          href={bookHref}
          variant="amber"
          className="h-11 px-4 text-sm sm:h-12 sm:px-[22px] sm:text-[15px]"
        >
          Book a 20 min call
        </ButtonLink>
      </Container>
    </header>
  );
}
