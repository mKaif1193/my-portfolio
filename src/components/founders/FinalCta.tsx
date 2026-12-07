import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { ButtonLink } from "@/components/site/Button";
import { FadeIn } from "@/components/site/FadeIn";
import { founderSocials } from "./links";

export function FinalCta() {
  // Inside #book itself, a link to #book does nothing. Until the Calendly
  // link exists, this button opens an email instead.
  const bookHref =
    DATA.contact.calendly ||
    `mailto:${DATA.contact.email}?subject=${encodeURIComponent("20 min call")}`;

  return (
    <section
      id="book"
      aria-labelledby="book-title"
      className="scroll-mt-6 pb-10 pt-20 sm:pt-24"
    >
      <Container theme="night">
        <FadeIn>
          <div className="rounded-[20px] bg-night-amber px-6 py-10 text-night-on-amber sm:p-14">
            <h2
              id="book-title"
              className="font-grotesk text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[40px]"
            >
              {DATA.founders.cta.heading}
            </h2>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.6]">
              {DATA.founders.cta.line}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={bookHref} variant="dark" size="lg">
                Book a 20 min call
              </ButtonLink>
              <ButtonLink
                href={DATA.contact.social.WhatsApp.url}
                variant="outline-on-amber"
                size="lg"
              >
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </FadeIn>

        <footer className="mt-8 flex flex-col gap-2 text-[13px] text-night-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {DATA.name} ·{" "}
            <a
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex min-h-11 items-center underline-offset-4 hover:text-night-text hover:underline"
            >
              {DATA.contact.email}
            </a>
          </p>
          <ul className="flex gap-5">
            {founderSocials.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center hover:text-night-text"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </Container>
    </section>
  );
}
