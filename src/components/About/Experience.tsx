import { experience } from "../../lib/content";

/** Experience entries from the resume. */
export function Experience() {
  return (
    <div>
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">EXPERIENCE</h3>

      <ul className="space-y-6">
        {experience.map((job) => (
          <li key={job.org} className="border-l border-line pl-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-sm text-hl">{job.role}</p>
              <span className="font-pixel text-[10px] uppercase tracking-[0.14em] text-muted">
                {job.period}
              </span>
            </div>
            <p className="mt-1 text-[13px] text-muted">
              {job.org} · {job.place}
            </p>

            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg/90">
              {job.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 bg-muted" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
