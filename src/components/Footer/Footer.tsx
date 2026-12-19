import { contact, profile } from "../../lib/content";
import { Container } from "../ui/Container";
import { ASCIIHelix } from "./ASCIIHelix";

/** Page footer: helix strip, small links and a credit line. */
export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line pb-16 pt-0 md:pb-0">
      <ASCIIHelix />

      <Container className="flex flex-col gap-3 py-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-pixel uppercase tracking-[0.14em]">
          {profile.name} — {new Date().getFullYear()}
        </p>
        <ul className="flex flex-wrap gap-4">
          <li>
            <a className="transition-colors hover:text-hl" href={contact.github}>
              GitHub
            </a>
          </li>
          <li>
            <a className="transition-colors hover:text-hl" href={contact.linkedin}>
              LinkedIn
            </a>
          </li>
          <li>
            <a className="transition-colors hover:text-hl" href={contact.resume}>
              Resume
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
