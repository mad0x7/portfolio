import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
};

/** Shared section shell: anchor target, responsive padding, optional divider. */
export function Section({ id, children, className = "", bordered = true }: SectionProps) {
  return (
    <section
      id={id}
      className={[
        "scroll-mt-6 py-16 sm:py-20 lg:py-24",
        bordered ? "border-t border-line" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Container>{children}</Container>
    </section>
  );
}
