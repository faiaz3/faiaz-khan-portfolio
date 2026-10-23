// Shared TypeScript interfaces for Faiaz Khan's portfolio website

export interface NavItem {
  label: string;
  href: string;
}

export interface ProfileData {
  name: string;
  statusBadge: string;
  headline: string;
  subHeadline: string;
  summary: string;
  location: string;
  email: string;
  phones: string[];
  linkedinUrl: string;
  linkedinHandle: string;
  servicesOffered: string[];
}

export interface Specialization {
  id: string;
  title: string;
  description: string;
  iconName: 'GraduationCap' | 'Server' | 'Bot' | 'Code2';
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  iconName: 'GraduationCap' | 'Network' | 'Workflow' | 'Terminal' | 'Briefcase' | 'Globe';
  skills: string[];
}

export type ProjectCategory =
  | 'All'
  | 'AI & Workflow Automation'
  | 'Networking & Infrastructure'
  | 'Software Engineering';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  problemAndApproach: string;
  technologies: string[];
  linkedinRefUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  durationBadge: string;
  focusArea: string;
  responsibilities: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  expiry?: string;
  focusTopics?: string[];
  category: 'Core Technical & TVET' | 'Additional & Co-Curricular';
}
