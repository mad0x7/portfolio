import type { ReactNode } from "react";

/**
 * Shared content column. Width and outer margins come from the layout tokens
 * in src/index.css (--content-max, --gutter, --rail-clear).
 *
 * --content-max is the inner content width: the max-width adds the side
 * margins, so the content itself stays at most --content-max wide. From lg up
 * both outer margins are at least --rail-clear, which keeps the column
 * centered in the full viewport and leaves the floating nav rail inside the
 * right outer margin. The rail is never a separate layout column.
 */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "mx-auto w-full max-w-[calc(var(--content-max)_+_2_*_var(--gutter))] px-[var(--gutter)]",
        "lg:max-w-[calc(var(--content-max)_+_2_*_max(var(--gutter),var(--rail-clear)))] lg:px-[max(var(--gutter),var(--rail-clear))]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
