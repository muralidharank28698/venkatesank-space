import type { Publication } from "@/types";

export const publications: Publication[] = [
  {
    id: 1,
    title:
      "Additively manufactured Ti6Al4V-Ag doped biphasic calcium phosphate composite scaffold for bone tissue engineering",
    journal: "Ceramics International",
    year: 2025,
    doi: "https://doi.org/10.1016/j.ceramint.2025.03.296",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 2,
    title:
      "Facile synthesis of silver-loaded bioactive glass ceramic nanoparticles for antimicrobial and osteogenic applications",
    journal: "Advanced Powder Technology",
    year: 2025,
    doi: "https://doi.org/10.1016/j.apt.2025.104892",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 3,
    title:
      "Bioactive glass-ceramic coated Ti6Al4V alloy scaffold for enhanced osseointegration",
    journal: "Biomaterials Advances",
    year: 2024,
    doi: "https://doi.org/10.1016/j.bioadv.2024.214070",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 4,
    title:
      "Nano-architectured titanium scaffolds with antimicrobial and osteogenic dual functionality",
    journal: "ACS Applied Materials & Interfaces",
    year: 2024,
    doi: "https://doi.org/10.1021/acsami.4c14191",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 5,
    title:
      "Pulsed laser deposited hydroxyapatite coating on additively manufactured Ti6Al4V for biomedical implants",
    journal: "Materials Chemistry and Physics",
    year: 2024,
    doi: "https://doi.org/10.1016/j.matchemphys.2024.130170",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 6,
    title:
      "Bioactive glass ceramic scaffold with antimicrobial activity for bone tissue engineering",
    journal: "ACS Applied Bio Materials",
    year: 2023,
    doi: "https://doi.org/10.1021/acsabm.3c00163",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 7,
    title:
      "Surface modification of additively manufactured titanium scaffolds for enhanced biocompatibility",
    journal: "Journal of the Mechanical Behavior of Biomedical Materials",
    year: 2023,
    doi: "https://doi.org/10.1016/j.jmbbm.2023.106210",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 8,
    title:
      "Silver incorporated bioactive glass ceramic nanoparticles for antimicrobial applications",
    journal: "Advanced Powder Technology",
    year: 2023,
    doi: "https://doi.org/10.1016/j.apt.2023.104098",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 9,
    title:
      "Bioactive coating on SLM-fabricated Ti6Al4V implant for enhanced osseointegration",
    journal: "Surfaces and Interfaces",
    year: 2023,
    doi: "https://doi.org/10.1016/j.surfin.2023.103425",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 10,
    title:
      "Surface functionalization of titanium alloy with bioactive glass ceramic for orthopedic applications",
    journal: "Surfaces and Interfaces",
    year: 2022,
    doi: "https://doi.org/10.1016/j.surfin.2022.102275",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 11,
    title:
      "Hydroxyapatite-bioactive glass ceramic composite coating on Ti6Al4V by electrophoretic deposition",
    journal: "Materials Chemistry and Physics",
    year: 2022,
    doi: "https://doi.org/10.1016/j.matchemphys.2022.126867",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 12,
    title:
      "Sol-gel synthesis and characterization of bioactive glass ceramic nanoparticles for biomedical applications",
    journal: "Advanced Powder Technology",
    year: 2021,
    doi: "https://doi.org/10.1016/j.apt.2021.10.008",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 13,
    title:
      "Synthesis and characterization of nano-hydroxyapatite for biomedical applications",
    journal: "Materials Chemistry and Physics",
    year: 2019,
    doi: "https://doi.org/10.1016/j.matchemphys.2019.121788",
    coauthors: "Kesavan V., et al.",
  },
  {
    id: 14,
    title:
      "Bioactive glass ceramic nanocomposite for tissue engineering scaffold applications",
    journal: "Journal of Biomedical Materials Research",
    year: 2019,
    doi: "#",
    coauthors: "Kesavan V., et al.",
  },
];

export const publicationYears = [...new Set(publications.map((p) => p.year))].sort(
  (a, b) => b - a
);
