import { interests, interestsHeading } from "../../data/skills";

/** Short one-line interests. Renders nothing while the list is empty. */
export function Interests() {
  if (interests.length === 0) return null;

  return (
    <div>
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">{interestsHeading}</h3>

      <ul className="divide-y divide-line border-y border-line">
        {interests.map((item) => (
          <li key={item} className="py-3 text-sm leading-relaxed text-fg">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
