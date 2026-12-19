import type { ReactNode } from "react";
import { FileText, Mail } from "lucide-react";
import { contact } from "../../lib/content";
import { GitHubIcon, LinkedInIcon } from "../ui/BrandIcons";

type SocialLink = {
  label: string;
  href: string;
  external: boolean;
  icon: ReactNode;
};

const LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: contact.github,
    external: true,
    icon: <GitHubIcon size={16} />,
  },
  {
    label: "LinkedIn",
    href: contact.linkedin,
    external: true,
    icon: <LinkedInIcon size={16} />,
  },
  {
    label: "Email",
    href: `mailto:${contact.email}`,
    external: false,
    icon: <Mail size={16} aria-hidden="true" />,
  },
  {
    label: "Resume",
    href: contact.resume,
    external: false,
    icon: <FileText size={16} aria-hidden="true" />,
  },
];

/** Compact icon row beside the tagline. URLs come from content.ts. */
export function SocialLinks() {
  return (
    <ul className="flex items-center gap-2" aria-label="Social and contact links">
      {LINKS.map(({ label, href, external, icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer noopener" : undefined}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line bg-bg/50 text-muted transition-colors hover:border-muted hover:text-hl"
          >
            {icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
