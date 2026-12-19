import { Container } from "../ui/Container";

const QUOTE =
  "O my soul, do not aspire to immortal life, but exhaust the limits of the possible.";

/** Closing quote before the footer. No author attribution is shown. */
export function Quote() {
  return (
    <section aria-label="Quote" className="pt-0 pb-12 sm:pb-14">
      <Container>
        <figure className="flex min-h-[10rem] items-center justify-center rounded-lg border border-line bg-bg/40 px-6 py-10 text-center sm:min-h-[12rem] sm:px-10 sm:py-12">
          <blockquote className="max-w-3xl text-base italic leading-relaxed text-fg sm:text-lg md:text-xl">
            <p>“{QUOTE}”</p>
          </blockquote>
        </figure>
      </Container>
    </section>
  );
}
