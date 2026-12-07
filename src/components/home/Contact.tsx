import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { ButtonLink } from "@/components/site/Button";
import { FadeIn } from "@/components/site/FadeIn";

export function Contact() {
  const domain = DATA.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-28 pb-10 pt-20 sm:pt-24 md:scroll-mt-16"
    >
      <Container>
        <FadeIn>
          <div className="rounded-[20px] bg-paper-ink px-6 py-10 sm:p-14">
            <h2
              id="contact-title"
              className="font-tight text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-paper-surface sm:text-[40px]"
            >
              {DATA.home.contact.heading}
            </h2>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.6] text-paper-border-strong">
              {DATA.home.contact.line}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`mailto:${DATA.contact.email}`} variant="light">
                Email me
              </ButtonLink>
              <ButtonLink
                href={DATA.contact.social.LinkedIn.url}
                variant="outline-on-ink"
              >
                LinkedIn
              </ButtonLink>
            </div>
          </div>
        </FadeIn>

        <footer className="mt-8 flex flex-wrap justify-between gap-2 text-[13px] text-paper-text-faint">
          <p>
            © {new Date().getFullYear()} {DATA.name}
          </p>
          <p>{domain}</p>
        </footer>
      </Container>
    </section>
  );
}
