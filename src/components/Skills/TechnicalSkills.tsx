import { skillRows, skillsHeading } from "../../data/skills";

/** Skills ledger: labels on the left, technologies on the right. */
export function TechnicalSkills() {
  return (
    <div>
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">{skillsHeading}</h3>

      <dl className="divide-y divide-line border-y border-line">
        {skillRows.map((row) => (
          <div
            key={row.label}
            className="grid gap-2 py-3 sm:grid-cols-[26%_1fr] sm:gap-6"
          >
            <dt className="text-[13px] leading-relaxed text-muted">
              {row.projectAnchor ? (
                <a
                  href={`#${row.projectAnchor}`}
                  className="rounded-sm underline decoration-line underline-offset-4 transition-colors hover:text-hl hover:decoration-current"
                >
                  {row.label}
                </a>
              ) : (
                row.label
              )}
            </dt>
            <dd
              className={[
                "text-sm leading-relaxed",
                row.muted ? "text-muted" : "text-fg",
              ].join(" ")}
            >
              {row.items.join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
