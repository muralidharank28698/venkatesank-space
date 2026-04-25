import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "cranio-implants",
    title: "Ti6Al4V Cranio-maxillofacial Implants",
    description:
      "Designed and fabricated patient-specific cranio-maxillofacial implants using selective laser melting (SLM) of Ti6Al4V alloy. Developed bioactive ceramic coatings to enhance osseointegration and antimicrobial performance for clinical translation.",
    techStack: ["SLM", "Ti6Al4V", "Bioactive Coatings", "In-vitro Testing"],
    icon: "🦴",
  },
  {
    id: "nano-scaffolds",
    title: "Nano-Architectured 3D Printed Scaffolds",
    description:
      "PhD thesis project on nano-architectured scaffolds combining additive manufacturing with pulsed laser deposition (PLD) to create multi-functional implant surfaces with controlled porosity, bioactivity, and antimicrobial properties.",
    techStack: ["Additive Manufacturing", "Nano-coating", "PLD", "Scaffold Design"],
    icon: "🔬",
  },
  {
    id: "bioactive-glass",
    title: "Bioactive Glass Ceramic Scaffold",
    description:
      "Developed novel bioactive glass ceramic compositions via sol-gel synthesis for bone tissue engineering. Incorporated silver nanoparticles for antimicrobial functionality while maintaining biocompatibility and osteogenic potential.",
    techStack: ["Sol-gel", "Bioceramic", "Silver NPs", "Tissue Engineering"],
    icon: "🧪",
  },
];
