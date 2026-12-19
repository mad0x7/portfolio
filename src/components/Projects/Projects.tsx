import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { ProjectCards } from "./ProjectCards";

/** Projects section: the four confirmed projects, from the resume. */
export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading index="" title="Projects" hint="" />
      <ProjectCards />
    </Section>
  );
}
