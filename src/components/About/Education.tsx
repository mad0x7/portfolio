import { education } from "../../lib/content";

/** Education rows and the graded coursework list. All values from the resume. */
export function Education() {
  return (
    <div>
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">EDUCATION</h3>

      <ul className="divide-y divide-line border-y border-line">
        {education.map((entry) => (
          <li key={entry.school} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:gap-4">
            <div>
              <p className="text-sm text-hl">{entry.school}</p>
              {entry.programme ? (
                <p className="mt-1 text-[13px] text-muted">{entry.programme}</p>
              ) : null}
              <p className="mt-1 text-[12px] text-muted">{entry.detail}</p>
            </div>
            {entry.period ? (
              <span className="font-pixel text-[10px] uppercase tracking-[0.14em] text-muted">
                {entry.period}
              </span>
            ) : null}
          </li>
        ))}
      </ul>

      {/* <p className="mt-6 mb-3 font-pixel text-[10px] uppercase tracking-[0.16em] text-muted">
        Coursework
      </p> */}
      {/* <ul className="flex flex-wrap gap-2">
        {coursework.map((course) => (
          <li
            key={course}
            className="rounded-sm border border-line px-2 py-1 text-[11px] text-fg/90"
          >
            {course}
          </li>
        ))}
      </ul> */}
    </div>
  );
}
