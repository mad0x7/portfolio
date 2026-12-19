export type SectionId = "home" | "projects" | "skills" | "about";

export type SectionMeta = {
  id: SectionId;
  label: string;
};

/** The four main anchors. Order controls the nav rail and the mobile menu. */
export const SECTIONS: SectionMeta[] = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
];
