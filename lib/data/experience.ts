import type { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    id: "deakin-research-assistant",
    role: "Casual Research Assistant",
    organization: "Deakin University",
    location: "Geelong, Victoria, Australia",
    startDate: "Feb 2026",
    type: "Research",
    description:
      "FDM polymer 3D printing, cyclic voltammetry, electrochemical impedance spectroscopy, and electrochemistry research.",
    bullets: [
      "Conducting FDM polymer 3D printing experiments for advanced material applications",
      "Performing cyclic voltammetry (CV) and electrochemical impedance spectroscopy (EIS) characterization",
      "Supporting electrochemistry research projects within the materials engineering group",
    ],
    skills: ["FDM 3D Printing", "CV", "EIS", "Electrochemistry"],
  },
  {
    id: "deakin-teaching-fellow",
    role: "Graduate Research Teaching Fellow",
    organization: "Deakin University",
    location: "Melbourne, Australia",
    startDate: "Feb 2026",
    type: "Teaching",
    description:
      "Teaching and laboratory instruction in Chemistry, Materials Science, and Biomedical Engineering.",
    bullets: [
      "Delivering laboratory sessions in Chemistry and Materials Science",
      "Mentoring undergraduate students in Biomedical Engineering courses",
      "Developing teaching materials and assessment strategies for engineering units",
    ],
    skills: ["Chemistry", "Materials Science", "Biomedical Engineering"],
  },
  {
    id: "deakin-phd",
    role: "Graduate Research Scholar",
    organization: "Deakin University",
    location: "Geelong, Victoria, Australia",
    startDate: "May 2024",
    endDate: "Jan 2026",
    type: "Research",
    description:
      "PhD candidate focused on nano-architectured 3D printed scaffolds for biomedical applications.",
    bullets: [
      "Designed and fabricated nano-architectured 3D printed Ti6Al4V scaffolds using selective laser melting (SLM)",
      "Applied pulsed laser deposition (PLD) for bioactive ceramic coatings on titanium implants",
      "Conducted in-vitro biocompatibility and antimicrobial studies on scaffold systems",
      "Published research in top-tier journals including ACS Applied Materials & Interfaces and Ceramics International",
      "Collaborated with CSIR-CECRI India on cranio-maxillofacial implant development",
    ],
    skills: ["SLM", "PLD", "Ti6Al4V", "In-vitro", "Bioceramics"],
  },
  {
    id: "csir-project-associate",
    role: "Project Associate",
    organization: "CSIR-CECRI",
    location: "Karaikudi, India",
    startDate: "Sep 2020",
    endDate: "Dec 2024",
    type: "Industry",
    description:
      "Cranio-maxillofacial implant development using SLM additive manufacturing and bioactive coatings.",
    bullets: [
      "Developed Ti6Al4V cranio-maxillofacial implants using selective laser melting (SLM)",
      "Applied bioactive glass ceramic and hydroxyapatite coatings on titanium substrates",
      "Characterized materials using SEM, XRD, FTIR, Raman spectroscopy, and mechanical testing",
      "Performed cell viability, proliferation, and antimicrobial assays on coated implants",
      "Contributed to 14+ peer-reviewed publications with h-index of 8 and 210+ citations",
    ],
    skills: [
      "SLM",
      "Bioactive Coatings",
      "SEM",
      "XRD",
      "Cell Culture",
      "Antimicrobial Assays",
    ],
  },
];
