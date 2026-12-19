/**
 * Page content. Everything here comes from resume.pdf or from the user.
 * Anything still unknown stays a placeholder and is never invented.
 */

export const profile = {
  name: "Madhav",
  /** Lower-case word used inside the ASCII Cinema title piece. */
  asciiName: "madhav",
  role: "Building from the Bits Up",
  location: "Chandigarh, India",
} as const;

export const contact = {
  email: "madhvv.542@gmail.com",
  github: "https://github.com/mad0x7",
  linkedin: "https://www.linkedin.com/in/madhav-virmani-854792347/",
  resume: "/resume.pdf",
} as const;

export const introduction =
  "0 and 1, got us this whole beautiful digital world, and I'm still not over that. I spend my time in the layers underneath it: transistors, processors, and how hardware talks to hardware. Security lives down there too, and it's the part people assume is fine. I want to build it in, not bolt it on.";

export const introTags = ["Embedded systems", "RTL and FPGA","Analog IC design", "Cybersecurity"] as const;

export const education = [
  {
    school: "Punjab Engineering College, Chandigarh",
    programme: "B.Tech, Electronics and Communication Engineering",
    detail: "CGPA 9.12 / 10 through Semester IV",
    period: "2028",
  },
  // {
  //   school: "Class XII (CBSE)",
  //   programme: "",
  //   detail: "93.2%",
  //   period: "",
  // },
  // {
  //   school: "Class X (CBSE)",
  //   programme: "",
  //   detail: "97.2%",
  //   period: "",
  // },
] as const;

export const coursework = [
  "Analog Electronics (A+)",
  "Electronic Devices and Circuits (A+)",
  "Digital Logic Design (A+)",
  "Circuit Theory (A+)",
  "Control Systems (A+)",
  "Signals and Systems (A)",
  "CMOS VLSI Design (A)",
  "Microprocessors and Microcontrollers (A)",
] as const;

export const experience = [
  {
    org: "Semiconductor Research Centre (SRC), Punjab Engineering College",
    role: "Research Intern, Fab Lab",
    place: "Chandigarh, India",
    period: "June 2026 – July 2026",
    points: [
      "Completed a two-month research internship across semiconductor fabrication, analog IC design and embedded sensing, and documented the findings in a technical report.",
      "Designed and simulation-verified a two-stage CMOS transimpedance amplifier in Cadence Virtuoso with the SCL 180 nm PDK: about 80 dB gain, 10.35 MHz bandwidth and 82.17° phase margin.",
      "Modeled a Kapton/Cu/PDMS triboelectric nanogenerator in COMSOL Multiphysics for neuromorphic and biomedical sensing.",
      "Built a two-node wireless automatic tank-filling system from Arduino Nano, ESP32, ultrasonic and flow sensors, NRF24L01 and a relay, with closed-loop pump control.",
    ],
  },
] as const;

export type ProjectLink = { label: string; href: string };

export const projects = [
  {
    id: "poqu-riscv",
    anchorId: "project-poqu-riscv",
    title: "PoQu-RISC-V",
    subtitle: "RISC-V SoC with an ML-DSA NTT accelerator",
    image: "/projects/poqu-riscv.webp",
    imageWidth: 1600,
    imageHeight: 900,
    imageSrcSet:
      "/projects/poqu-riscv-480.webp 480w, /projects/poqu-riscv-640.webp 640w, /projects/poqu-riscv-800.webp 800w, /projects/poqu-riscv-1200.webp 1200w, /projects/poqu-riscv.webp 1600w",
    imageFit: "contain" as const,
    tags: ["SystemVerilog", "FPGA", "Ibex", "Artix-7"],
    links: [{ label: "GitHub", href: "https://github.com/mad0x7/PoQu-RISCV" }] as ProjectLink[],
    points: [
      "A secure-boot SoC built around the Ibex RISC-V core on a Digilent Arty A7 FPGA, aimed at the post-quantum era. Before it runs any firmware, the chip checks the image's hash and version, verifies its signature (ECDSA P-256, ML-DSA-44, or both), and rejects anything that fails. The Number Theoretic Transform is the heavy part of ML-DSA, so I wrote a custom RTL datapath for the 256-point NTT and built it into an accelerator for the core. In testing, the boot flow accepted the 2 valid images and rejected all 11 invalid ones, and ML-DSA-44 signing ran 10.69% faster end to end.",
    ],
  },
  {
    id: "cmos-tia",
    anchorId: "project-cmos-tia",
    title: "CMOS Transimpedance Amplifier",
    subtitle: "Two-stage TIA for nanoampere inputs, SCL 180 nm",
    image: "/projects/cmos-tia.webp",
    imageWidth: 1600,
    imageHeight: 873,
    imageSrcSet:
      "/projects/cmos-tia-480.webp 480w, /projects/cmos-tia-640.webp 640w, /projects/cmos-tia-800.webp 800w, /projects/cmos-tia-1200.webp 1200w, /projects/cmos-tia.webp 1600w",
    imageFit: "cover" as const,
    tags: ["Cadence Virtuoso", "Spectre", "180 nm PDK", "Analog design"],
    links: [] as ProjectLink[],
    points: [
      "A two-stage CMOS transimpedance amplifier, a circuit that turns very small input currents (here, nanoamperes) into a voltage you can measure. I designed it in Cadence Virtuoso on the SCL 180 nm PDK and checked it with DC, AC, transient, stability and noise simulations. It reaches about 80 dB gain with 10.35 MHz bandwidth, 82.17° phase margin and 4.8 pA/√Hz input-referred noise. Most of the work is in the trade-offs, because gain, bandwidth, noise and stability all pull against each other.",
    ],
  },
  {
    id: "sky-sentinels",
    anchorId: "project-sky-sentinels",
    title: "Sky Sentinels",
    subtitle: "Drone surveillance system, Smart India Hackathon 2024",
    image: "/projects/sky-sentinels.webp",
    imageWidth: 1200,
    imageHeight: 1600,
    imageSrcSet:
      "/projects/sky-sentinels-480.webp 480w, /projects/sky-sentinels-640.webp 640w, /projects/sky-sentinels-800.webp 800w, /projects/sky-sentinels.webp 1200w",
    imageFit: "cover" as const,
    tags: ["Raspberry Pi", "APM 2.8", "YOLO", "Stereo vision"],
    links: [] as ProjectLink[],
    points: [
      "A drone surveillance and rescue system built for Smart India Hackathon 2024. A Raspberry Pi sits alongside an APM 2.8 flight controller and handles the real-time processing. It runs a stereo-vision pipeline with YOLO object detection, so the drone can see what's in front of it and roughly how far away it is. Images and telemetry stream out over sockets and WebSockets. The main work was joining more than five hardware and software subsystems into one system that actually flies.",
    ],
  },
  {
    id: "teng",
    anchorId: "project-teng-analysis",
    title: "TENG Analysis",
    subtitle: "Triboelectric nanogenerator model in COMSOL",
    image: "/projects/teng.webp",
    imageWidth: 1092,
    imageHeight: 1020,
    imageSrcSet:
      "/projects/teng-480.webp 480w, /projects/teng-640.webp 640w, /projects/teng-800.webp 800w, /projects/teng.webp 1092w",
    imageFit: "cover" as const,
    tags: ["COMSOL Multiphysics", "Modeling", "Sensing"],
    links: [] as ProjectLink[],
    points: [
      "A COMSOL Multiphysics model of a triboelectric nanogenerator, a device that turns contact between two materials into electrical charge. I modelled a Kapton/Cu/PDMS stack aimed at neuromorphic and biomedical sensing.",
    ],
  },
] as const;

export const positions = [
  { role: "Cyber Lead", org: "ACM Student Chapter, Punjab Engineering College" },
  { role: "Executive Body Member", org: "Robotics Society, Punjab Engineering College" },
  { role: "Executive Body Member", org: "IETE Student Forum, Punjab Engineering College" },
] as const;

/** Honest "now" line: the coursework and tools that the resume lists. */
export const focusNow = [
  "Neuromorphic Computing",
  "Quantum Cryptography",
] as const;
