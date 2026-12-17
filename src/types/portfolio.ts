export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'AI & Agent Engineering'
  | 'Database'
  | 'Cloud & Development'
  | '3D & Interaction';

export type TechIconKey =
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'nextjs'
  | 'html5'
  | 'css3'
  | 'tailwindcss'
  | 'nodejs'
  | 'fastapi'
  | 'restapi'
  | 'langchain'
  | 'langgraph'
  | 'rag'
  | 'aiagents'
  | 'multiagent'
  | 'llmorchestration'
  | 'openai'
  | 'gemini'
  | 'supabase'
  | 'postgresql'
  | 'mysql'
  | 'awss3'
  | 'git'
  | 'github'
  | 'vite'
  | 'threejs'
  | 'r3f'
  | 'gsap'
  | 'framermotion';

export interface SkillItem {
  id: TechIconKey;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  role: string;
  description: string;
  accent: string;
  isBrandIcon: boolean;
}

export interface TimelineEntry {
  id: string;
  type: 'Education' | 'Internship' | 'Course & Training';
  period: string;
  title: string;
  organization: string;
  subtitle?: string;
  description: string;
  technologies: TechIconKey[];
  note?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  category: string;
  position?: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  technologies: TechIconKey[];
  techLabels: string[];
  features: string[];
  learnings: string[];
  links: ProjectLink[];
  visibilityBadge?: 'Case Study' | 'Private Project' | 'Live Agency' | 'Live Platform';
  accentColor: string;
  previewVariant: 'prtech' | 'rpvision' | 'codex' | 'research' | 'pulsechat';
}

export interface AgencyPipelineStep {
  id: string;
  stage: string;
  role: string;
  summary: string;
}
