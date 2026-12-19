import type { ReactNode } from "react";

/**
 * Main scroll column. Full viewport width: the nav rail floats on the right
 * and Container keeps symmetric clearance, so the banner and content stay
 * centered in the full viewport rather than in a narrowed column.
 *
 * No z-index here: the hero cinema piece blends with the fixed flow field
 * behind it, and an ancestor stacking context would stop the blend.
 */
export function MainContent({ children }: { children: ReactNode }) {
  return <main className="relative">{children}</main>;
}
