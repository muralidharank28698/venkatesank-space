import type { EducationEntry } from "@/types";

export const education: EducationEntry[] = [
  {
    id: "phd",
    degree: "Doctor of Philosophy",
    field: "Biomedical Engineering",
    institution: "Deakin University & CSIR",
    startDate: "Jan 2022",
    endDate: "Mar 2026",
    achievements: [
      "h-index: 8",
      "Citations: 210+",
      "14+ Peer-reviewed Publications",
    ],
    thesis:
      "Nano-Architectured 3D Printed Scaffolds for Enhanced Osseointegration and Antimicrobial Performance",
    badgeLabel: "PhD",
  },
  {
    id: "mtech",
    degree: "Master of Technology",
    field: "Nanoscience & Technology",
    institution: "Pondicherry University",
    startDate: "Apr 2017",
    endDate: "Mar 2019",
    grade: "CGPA: 8.16/10",
    achievements: ["First Class", "Merit-Cum Scholarship"],
    badgeLabel: "M.Tech",
  },
  {
    id: "btech",
    degree: "Bachelor of Technology",
    field: "Biomedical Engineering",
    institution: "Pondicherry University",
    startDate: "May 2013",
    endDate: "Mar 2017",
    grade: "CGPA: 8.59/10",
    achievements: [
      "First Class with Distinction",
      "GATE AIR 150",
    ],
    badgeLabel: "B.Tech",
  },
];
