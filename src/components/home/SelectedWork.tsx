import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/Resume";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TechTagList } from "@/components/site/TechTag";
import { FadeIn } from "@/components/site/FadeIn";

type Project = (typeof DATA.projects)[number];

// Pixel sizes of the screenshots in /public, so next/image can reserve space.
const imageSizes: Record<string, { width: number; height: number }> = {
  "/THE EAZ LLC.png": { width: 1831, height: 730 },
  "/Resume Anlyzer Project (1).png": { width: 1299, height: 817 },
  "/Image Searcher Project.png": { width: 973, height: 811 },
  "/estore.png": { width: 1861, height: 811 },
};

function ProjectImage({
  project,
  className,
  sizes,
}: {
  project: Project;
  className: string;
  sizes: string;
}) {
  const size = imageSizes[project.image];
  if (!project.image || !size) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-[14px] border-2 border-dashed border-paper-border-strong bg-paper-surface p-6 text-center font-mono text-sm text-paper-text-muted",
          className
        )}
      >
        {project.imagePlaceholder || "[ADD SCREENSHOT]"}
      </div>
    );
  }
  return (
    <Image
      src={project.image}
      alt={`Screenshot of ${project.title}`}
      width={size.width}
      height={size.height}
      sizes={sizes}
      className={cn("w-full object-cover object-top", className)}
    />
  );
}

function TextLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-[15px] font-semibold text-paper-accent underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  );
}

function FeaturedProject({
  project,
  imageFirst,
  isFirst,
}: {
  project: Project;
  imageFirst: boolean;
  isFirst: boolean;
}) {
  return (
    <article
      className={cn(
        "grid items-center gap-8 border-b border-paper-border py-12 md:grid-cols-2 md:gap-12",
        isFirst && "pt-0"
      )}
    >
      <div className={cn("min-w-0", !imageFirst && "md:order-last")}>
        {project.image ? (
          <div className="overflow-hidden rounded-[14px] border border-paper-border bg-paper-surface">
            <ProjectImage
              project={project}
              sizes="(min-width: 768px) 528px, 100vw"
              className="h-[220px] sm:h-[320px]"
            />
          </div>
        ) : (
          <ProjectImage
            project={project}
            sizes="(min-width: 768px) 528px, 100vw"
            className="h-[220px] sm:h-[320px]"
          />
        )}
      </div>

      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper-accent">
          {project.eyebrow}
        </p>
        <h3 className="mt-3 font-tight text-[26px] font-bold leading-tight tracking-[-0.02em] text-paper-ink sm:text-[30px]">
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-[1.6] text-paper-text-muted">
          {project.summary}
        </p>
        {project.problem ? (
          <p className="mt-3 text-base leading-[1.6] text-paper-text-muted">
            <span className="font-semibold text-paper-text">Problem: </span>
            {project.problem}
          </p>
        ) : null}
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-base leading-[1.6] text-paper-text marker:text-paper-text-faint">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <div className="mt-5">
          <TechTagList items={project.technologies} />
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6">
          {project.liveUrl ? (
            <TextLink href={project.liveUrl}>Visit live site</TextLink>
          ) : null}
          {project.codeUrl ? (
            <TextLink href={project.codeUrl}>View code</TextLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const href = project.liveUrl || project.codeUrl;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-paper-border bg-paper-surface transition-colors hover:border-paper-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper-accent"
    >
      <div className="border-b border-paper-border">
        <ProjectImage
          project={project}
          sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
          className="h-[180px]"
        />
      </div>
      <div className="p-5">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper-accent">
          {project.eyebrow}
        </p>
        <h3 className="mt-2 flex items-center gap-1 font-tight text-lg font-semibold text-paper-ink">
          {project.title}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 text-paper-text-faint transition-colors group-hover:text-paper-ink"
          />
        </h3>
        <p className="mt-1.5 text-[15px] leading-[1.6] text-paper-text-muted">
          {project.summary}
        </p>
      </div>
    </a>
  );
}

export function SelectedWork() {
  const featured = DATA.projects.filter((p) => p.featured);
  const others = DATA.projects.filter((p) => !p.featured);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-28 pt-20 sm:pt-24 md:scroll-mt-16"
    >
      <Container>
        <SectionHeading
          id="work-title"
          eyebrow="Selected work"
          title="Projects people actually use"
        />

        <div>
          {featured.map((project, i) => (
            <FadeIn key={project.title}>
              {/* First row has text on the left, then sides alternate. */}
              <FeaturedProject
                project={project}
                imageFirst={i % 2 === 1}
                isFirst={i === 0}
              />
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <ul className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
            {others.map((project) => (
              <li key={project.title} className="flex min-w-0">
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </FadeIn>
      </Container>
    </section>
  );
}
