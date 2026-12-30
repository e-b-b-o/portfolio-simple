export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  location: string;
  siteUrl: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePdfUrl: string;
  resumeDownloadFilename: string;
}

export interface ProjectCaseDetail {
  problem: string;
  whatIBuilt: string;
  engineeringHighlights: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  description: string;
  role: string;
  stack: string[];
  features: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
  caseDetail: ProjectCaseDetail;
}

export interface ServiceOffering {
  id: string;
  badge: string;
  title: string;
  description: string;
  capabilities: string[];
  pricingNote: string;
  pricingFactors: string[];
  ctaLabel: string;
  ctaHref: string;
  visualType: 'fullstack' | 'ai-rag' | 'api-db';
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: 'Internship' | 'Education';
  projectTitle?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ResumeData {
  fullName: string;
  headline: string;
  location: string;
  phone: string;
  email: string;
  summary: string;
  education: {
    institution: string;
    degree: string;
    status: string;
  };
  experience: {
    role: string;
    organization: string;
    duration: string;
    project: string;
    summary: string;
    stack: string[];
  };
  skills: SkillGroup[];
  selectedProjects: {
    name: string;
    subtitle: string;
    status?: string;
    summary: string;
    stack: string[];
    githubUrl: string;
    liveUrl: string;
  }[];
}

export interface EngineeringNoteSection {
  number: string;
  heading: string;
  paragraphs: string[];
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
}

export interface EngineeringNote {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  projectContext: string;
  coverImage: string;
  coverAlt: string;
  leadParagraphs: string[];
  sections: EngineeringNoteSection[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
