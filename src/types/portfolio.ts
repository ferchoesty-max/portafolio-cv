export type Locale = 'es' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  es: string;
  en: string;
}

export type ProjectStatus = 'live' | 'in_polish' | 'repository';

export type ProjectCategory = 'live' | 'fullstack' | 'cloud' | 'systems';

export type ProjectFilter = 'all' | ProjectCategory;

export interface Project {
  id: string;
  title: string;
  subtitle: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: {
    es: readonly string[];
    en: readonly string[];
  };
  stack: readonly string[];
  status: ProjectStatus;
  categories: readonly ProjectCategory[];
  repoUrl?: string;
  demoUrl?: string;
  demoLabel?: LocalizedText;
  secondaryDemoUrl?: string;
  secondaryDemoLabel?: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  location: string;
  bullets: {
    es: readonly string[];
    en: readonly string[];
  };
}

export interface CertificationItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  date: LocalizedText;
  detail?: LocalizedText;
}

export interface SkillGroup {
  id: string;
  label: LocalizedText;
  items: readonly string[];
}
