import { focusNow } from "../../lib/content";

/** "Currently exploring" strip, built from the resume coursework and tools. */
export function CurrentlyExploring() {
  return (
    <div className="mt-12 max-w-2xl">
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">CURRENTLY EXPLORING</h3>
      <ul className="flex flex-wrap gap-2">
        {focusNow.map((item) => (
          <li
            key={item}
            className="rounded-sm border border-line bg-bg/60 px-3.5 py-2 text-[13px] text-fg"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
