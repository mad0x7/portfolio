import { introduction, introTags } from "../../lib/content";

/** Short introduction under the wordmark. Text comes from the resume. */
export function Introduction() {
  return (
    <div className="mt-8 max-w-[68rem]">
      <p className="text-sm leading-relaxed text-fg sm:text-[15px]">{introduction}</p>

      <ul className="mt-5 flex flex-wrap gap-2 font-pixel text-[10px] uppercase tracking-[0.14em] text-muted">
        {introTags.map((tag) => (
          <li key={tag} className="rounded-sm border border-line px-2 py-1">
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}
