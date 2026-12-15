export interface SocialLinks {
  github: string;
  linkedin: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  location: string;
  phone: string;
  email: string;
  experienceYears: string;
  motto: string;
  summary: string;
  lockIntro: string;
  lockKeySkills: string[];
  social: SocialLinks;
}

export interface AboutBlock {
  label: string;
  title: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  shortTitle: string;
  tagline: string;
  description: string;
  architectureNote: string;
  techStack: string[];
  features: string[];
  variant: 'ors' | 'tms';
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  score: string;
}
