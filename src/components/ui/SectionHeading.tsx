type SectionHeadingProps = {
  index: string;
  title: string;
  hint?: string;
};

/** Numbered, monospaced section heading. Keeps hierarchy consistent. */
export function SectionHeading({ index, title, hint }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
      <span className="font-pixel text-[10px] tracking-[0.2em] text-muted">{index}</span>
      <h2 className="text-2xl tracking-tight sm:text-3xl">{title}</h2>
      {hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </div>
  );
}
