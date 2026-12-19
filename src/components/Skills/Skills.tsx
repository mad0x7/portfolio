import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { TechnicalSkills } from "./TechnicalSkills";
import { Achievements } from "./Achievements";
import { Interests } from "./Interests";

/** Skills, achievements and interests. Content lives in src/data/skills.ts. */
export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading index="" title="Skills, achievements and interests" />
      <div className="space-y-10">
        <TechnicalSkills />
        <Achievements />
        <Interests />
      </div>
    </Section>
  );
}
