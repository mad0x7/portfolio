import { ArrowUpRight, FileText } from "lucide-react";
import { projects } from "../../lib/content";
import { GitHubIcon } from "../ui/BrandIcons";

type ProjectLink = { label: string; href: string };

function LinkIcon({ label }: { label: string }) {
  const lower = label.toLowerCase();
  if (lower.includes("github")) return <GitHubIcon size={15} />;
  if (lower.includes("doc") || lower.includes("report") || lower.includes("paper")) {
    return <FileText size={15} aria-hidden="true" />;
  }
  return <ArrowUpRight size={15} aria-hidden="true" />;
}

function ProjectLinks({ links }: { links: readonly ProjectLink[] }) {
  if (links.length > 0) {
    return (
      <ul className="flex items-center gap-1.5">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              aria-label={`${link.label} (opens in a new tab)`}
              title={link.label}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-muted hover:text-hl"
            >
              <LinkIcon label={link.label} />
            </a>
          </li>
        ))}
      </ul>
    );
  }

  // No verified URL yet: show muted placeholder icons, not fake links.
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-line text-muted/50">
        <GitHubIcon size={14} />
      </span>
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-line text-muted/50">
        <ArrowUpRight size={14} />
      </span>
    </div>
  );
}

/** Project cards: image, title, subtitle, points, tags and link slot. */
export function ProjectCards() {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.id} id={project.anchorId} className="scroll-mt-8">
          <article className="flex h-full flex-col rounded-lg border border-line bg-bg/70 p-4 backdrop-blur-[2px] transition-colors hover:border-muted/70 sm:p-5">
            <div className="overflow-hidden rounded-md border border-line bg-bg-2">
              <img
                src={project.image}
                srcSet={project.imageSrcSet}
                sizes="(min-width: 1024px) 508px, (min-width: 768px) calc(50vw - 6rem), calc(100vw - 76px)"
                width={project.imageWidth}
                height={project.imageHeight}
                alt={`${project.title} project image`}
                loading="lazy"
                decoding="async"
                className={[
                  "aspect-[16/10] w-full opacity-90 transition-opacity duration-300 hover:opacity-100",
                  project.imageFit === "contain" ? "object-contain" : "object-cover",
                ].join(" ")}
              />
            </div>

            <div className="flex flex-1 flex-col px-1 pt-5">
              <h3 className="text-lg leading-snug text-hl sm:text-xl">{project.title}</h3>
              <p className="mt-1 text-[12px] text-muted">{project.subtitle}</p>

              <div className="mt-4 space-y-2 text-sm leading-relaxed text-fg/90">
                {project.points.map((point) => (
                  <p key={point}>{point}</p>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-sm border border-line px-2 py-0.5 font-pixel text-[9px] uppercase tracking-[0.1em] text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <ProjectLinks links={project.links} />
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
