/**
 * Section 02 content: skills ledger, achievements and interests.
 * Everything Section 02 shows comes from this file. Edit the data here; the
 * components in src/components/Skills/ only render it.
 */

export const skillsHeading = "What I use, and where";
export const achievementsHeading = "Achievements";
export const interestsHeading = "Interests";

export type SkillRow = {
  /** Left-hand ledger label. */
  label: string;
  /** Items shown on the right, joined with " · ". */
  items: readonly string[];
  /**
   * Anchor id of the matching project card in Section 01. When set, the label
   * becomes a link to that card. Ids match the `anchorId` values in
   * src/lib/content.ts.
   */
  projectAnchor?: string;
  /** Render the row in the muted text token ("Still exploring"). */
  muted?: boolean;
};

export const skillRows: readonly SkillRow[] = [
  {
    label: "PoQu-RISC-V",
    projectAnchor: "project-poqu-riscv",
    items: ["SystemVerilog", "Vivado", "Ibex RISC-V core", "Arty A7 FPGA"],
  },
  {
    label: "CMOS Transimpedance Amplifier",
    projectAnchor: "project-cmos-tia",
    items: ["Cadence Virtuoso", "Spectre", "SCL 180 nm PDK"],
  },
  {
    label: "Sky Sentinels",
    projectAnchor: "project-sky-sentinels",
    items: ["Raspberry Pi", "APM 2.8", "YOLO", "Stereo vision"],
  },
  {
    label: "TENG Analysis",
    projectAnchor: "project-teng-analysis",
    items: ["COMSOL Multiphysics"],
  },
  {
    label: "Everyday",
    items: ["Python", "C / C++", "Linux", "Git", "Docker", "ROS 2", "Arduino", "ESP32"],
  },
  {
    label: "Still exploring",
    muted: true,
    items: [
      "Post-quantum cryptography",
      "IPsec and VPN traffic analysis",
      "Hardware security",
      "Semiconductor devices and fabrication",
    ],
  },
];

export type Achievement = {
  title: string;
  subtitle: string;
  /** Optional right-aligned year. Omit unless a year is confirmed. */
  year?: string;
};

export const achievements: readonly Achievement[] = [
  {
    title: "1st Runner-Up, Circuit City Heist Hardware Hackathon",
    subtitle: "Thapar University",
  },
  {
    title: "Top 2% nationally, NPTEL Programming in Modern C++",
    subtitle: "Elite and Silver certificate, offline proctored exam",
  },
  {
    title: "Elite Certificate, NPTEL Analog Electronics",
    subtitle: "Prof. Shanthi Pavan, IIT Madras",
  },
];

/**
 * Short one-line interests. Empty by default: the Interests block renders
 * nothing at all (no heading, no container, no gap) until an entry is added.
 */
export const interests: readonly string[] = [];
