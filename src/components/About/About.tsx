import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Biography } from "./Biography";
import { Education } from "./Education";
// import { Experience } from "./Experience";
import { PositionsAndResponsibilities } from "./PositionsAndResponsibilities";
import { Blog } from "./Blog";
import { Contact } from "./Contact";

/** About and contact. Blog and contact are subsections, not nav items. */
export function About() {
  return (
    <Section id="about">
      <SectionHeading index="" title="About and contact" />
      <div className="space-y-10">
        <Biography />
        <Education />
        {/* <Experience /> */}
        <PositionsAndResponsibilities />
        <Blog />
        <Contact />
      </div>
    </Section>
  );
}
