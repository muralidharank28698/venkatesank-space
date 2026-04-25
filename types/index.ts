export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  email: string;
  phone?: string;
  location: string;
  linkedin: string;
  googleScholar: string;
  researchGate: string;
  orcid: string;
  avatar?: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  startDate: string;
  endDate?: string;
  type: "Research" | "Teaching" | "Industry";
  description: string;
  bullets: string[];
  skills: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  startDate: string;
  endDate: string;
  grade?: string;
  achievements: string[];
  thesis?: string;
  badgeLabel: string;
}

export interface Publication {
  id: number;
  title: string;
  journal: string;
  year: number;
  doi: string;
  coauthors: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  icon: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
