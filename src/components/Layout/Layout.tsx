import type { ReactNode } from "react";

type LayoutProps = {
  nav: ReactNode;
  children: ReactNode;
};

/**
 * Page shell. No background colour here: the page background comes from
 * <body> so the fixed flow-field canvas stays visible behind the content.
 */
export function Layout({ nav, children }: LayoutProps) {
  return (
    <div className="relative min-h-screen text-fg">
      {nav}
      {children}
    </div>
  );
}
