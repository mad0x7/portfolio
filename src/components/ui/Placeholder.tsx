import type { ReactNode } from "react";

type PlaceholderProps = {
  label: string;
  note?: string;
  className?: string;
  children?: ReactNode;
};

/**
 * A visible, honest placeholder. It marks where real content goes.
 * Do not fill these with invented biography, project data or links.
 */
export function Placeholder({ label, note, className = "", children }: PlaceholderProps) {
  return (
    <div
      className={[
        "rounded-sm border border-dashed border-line bg-bg-2/40 px-4 py-5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <p className="font-pixel text-[10px] uppercase tracking-[0.18em] text-muted">{label}</p>
      {note ? <p className="mt-2 text-sm leading-relaxed text-muted">{note}</p> : null}
      {children}
    </div>
  );
}
