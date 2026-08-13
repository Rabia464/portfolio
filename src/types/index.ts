export interface Profile {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  availability: "available" | "open" | "unavailable";
  availabilityMessage: string;
  avatar: string;
  resumeUrl: string;
  keywords: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "twitter" | "email" | "website" | "scholar" | "medium";
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  techStack: string[];
  github?: string;
  live?: string;
  featured: boolean;
  year: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  description: string[];
  tech: string[];
  logo?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
  icon?: string;
}

export type SkillCategory =
  | "AI & ML"
  | "Languages"
  | "Frontend"
  | "Backend"
  | "DevOps"
  | "Tools";

export interface Research {
  id: string;
  title: string;
  institution: string;
  period: string;
  description: string;
  focus: string[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  url?: string;
  doi?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image?: string;
}

export interface Hackathon {
  id: string;
  name: string;
  placement: string;
  date: string;
  project: string;
  description: string;
  tech: string[];
}

export interface Leadership {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface TechStackItem {
  name: string;
  category: string;
  icon: string;
}

export interface OpenSourceContribution {
  id: string;
  repo: string;
  description: string;
  url: string;
  stars?: number;
  language: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: "work" | "education" | "achievement" | "project";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface CommandItem {
  id: string;
  label: string;
  href?: string;
  action?: string;
  keywords?: string[];
  group: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
}
