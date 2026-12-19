import { achievements, achievementsHeading } from "../../data/skills";

/** Achievements: Silkscreen index, title and muted subtitle. */
export function Achievements() {
  if (achievements.length === 0) return null;

  return (
    <div>
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">{achievementsHeading}</h3>

      <ol className="divide-y divide-line border-y border-line">
        {achievements.map((item, index) => (
          <li key={item.title} className="flex items-start gap-4 py-3 sm:gap-6">
            <span
              aria-hidden="true"
              className="mt-0.5 shrink-0 font-pixel text-[10px] tracking-[0.14em] text-muted"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-hl">{item.title}</p>
              <p className="mt-1 text-[12px] text-muted">{item.subtitle}</p>
            </div>
            {item.year ? (
              <span className="shrink-0 font-pixel text-[10px] uppercase tracking-[0.14em] text-muted">
                {item.year}
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
