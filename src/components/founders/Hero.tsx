import Image from "next/image";
import { DATA } from "@/data/Resume";
import { Container } from "@/components/site/Container";
import { ButtonLink } from "@/components/site/Button";
import { bookHref } from "./links";

export function Hero() {
  const { eyebrow, headline, intro, trustLine, heroShot } = DATA.founders;

  return (
    <section aria-labelledby="hero-title" className="pb-20 pt-10 sm:pt-16">
      <Container
        theme="night"
        className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
      >
        {/* Container query on the text column: the H1 size follows this
            column's width (cqi), so both lines fit beside the frame. */}
        <div className="min-w-0 lg:[container-type:inline-size]">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-night-amber">
            {eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-5 font-grotesk text-[40px] font-bold leading-[1.04] tracking-[-0.03em] text-night-text sm:text-[56px] lg:text-[clamp(36px,8.6cqi,64px)]"
          >
            {headline.map((line) => (
              <span key={line} className="block lg:whitespace-nowrap">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[58ch] text-[19px] leading-[1.6] text-night-text-muted">
            {intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={bookHref} variant="amber" size="lg">
              Book a 20 min call
            </ButtonLink>
            <ButtonLink href="#case" variant="night-outline" size="lg">
              See a real build
            </ButtonLink>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <Image
              src={DATA.avatarUrl}
              alt={`Photo of ${DATA.name}`}
              width={44}
              height={44}
              priority
              className="size-11 rounded-full border border-night-border object-cover"
              style={{ objectPosition: "50% 30%" }}
            />
            <p className="text-[15px] text-night-text-muted">{trustLine}</p>
          </div>
        </div>

        <figure className="w-full min-w-0">
          <div className="overflow-hidden rounded-2xl border border-night-border bg-night-surface-2">
            <div className="flex h-10 items-center gap-2 border-b border-night-border px-4">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-night-text-faint" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-night-text-faint" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-night-text-faint" />
              <span className="ml-3 font-mono text-xs text-night-text-muted">
                {heroShot.domain}
              </span>
            </div>
            {/* Real pixel size, no object-fit, so the frame matches the
                image's aspect ratio and nothing is cropped. */}
            <Image
              src={heroShot.image}
              alt={`Screenshot of the live ${heroShot.domain} platform`}
              width={heroShot.imageWidth}
              height={heroShot.imageHeight}
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 font-mono text-xs text-night-text-muted">
            {heroShot.caption}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
