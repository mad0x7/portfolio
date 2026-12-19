import { positions } from "../../lib/content";

/** Leadership roles from the resume. */
export function PositionsAndResponsibilities() {
  return (
    <div>
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">
        LEADERSHIP ROLES
      </h3>

      <ul className="divide-y divide-line border-y border-line">
        {positions.map((position) => (
          <li
            key={`${position.role}-${position.org}`}
            className="grid gap-1 py-3 sm:grid-cols-[26%_1fr] sm:gap-6"
          >
            <span className="text-sm text-hl">{position.role}</span>
            <span className="text-[13px] text-muted">{position.org}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
