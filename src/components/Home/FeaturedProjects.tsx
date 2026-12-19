import { projects } from "../../lib/content";

/** Stable project ids shown in the Home Featured Work block, in this order. */
const FEATURED_PROJECT_IDS = ["poqu-riscv", "sky-sentinels"] as const;

/** Featured project teasers. Text comes from the resume. */
export function FeaturedProjects() {
  const featured = FEATURED_PROJECT_IDS.flatMap((id) => {
    const project = projects.find((entry) => entry.id === id);
    return project ? [project] : [];
  });

  return (
    <div className="mt-12">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h3 className="text-sm tracking-[0.16em] text-muted">FEATURED WORK</h3>
        {/* <span className="font-pixel text-[10px] uppercase tracking-[0.16em] text-muted">
          {featured.length} projects
        </span> */}
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {featured.map((project, index) => (
          <li key={project.id}>
            <a
              href={`#${project.anchorId}`}
              className="group flex h-full flex-col gap-2 rounded-sm border border-line bg-bg/60 p-4 transition-colors hover:border-muted"
            >
              <span className="flex items-baseline gap-2 font-pixel text-[10px] tracking-[0.14em] text-muted">
                {String(index + 1).padStart(2, "0")}
                <span className="h-px flex-1 bg-line" />
              </span>
              <span className="text-base leading-snug text-hl">{project.title}</span>
              <span className="text-[12px] leading-relaxed text-muted">{project.subtitle}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
