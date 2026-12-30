import type { NavItem, SiteConfig } from '@/types/portfolio';

export const SITE_CONFIG: SiteConfig = {
  name: 'Ebisa Getachew',
  shortName: 'Ebisa',
  role: 'Full-Stack Developer & Software Engineering Student',
  tagline:
    'Full-stack developer building modern, AI-powered web applications with TypeScript, Next.js, NestJS, and PostgreSQL.',
  location: 'Ethiopia',
  siteUrl: 'https://ebisagetachew.me',
  email: 'ebisagetachew1243@gmail.com',
  phone: '+251920069112',
  githubUrl: 'https://github.com/e-b-b-o',
  linkedinUrl: 'https://www.linkedin.com/in/ebisa-getachew-73aa21358/',
  resumePdfUrl: '/resume/Ebisa-Getachew-Resume.pdf',
  resumeDownloadFilename: 'Ebisa-Getachew-Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/#services' },
  { label: 'Experience', href: '/#experience' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
  { label: 'Notes', href: '/notes' },
];

export const WORKING_PRINCIPLES = [
  {
    title: 'End-to-end ownership',
    description:
      'From relational database schemas and REST APIs to responsive interfaces, I build cohesive systems where frontend and backend align cleanly.',
  },
  {
    title: 'Type safety across boundaries',
    description:
      'Strict TypeScript, schema validation with Zod, and clear data contracts catch integration issues before code reaches users.',
  },
  {
    title: 'Grounded AI workflows',
    description:
      'When building AI features, I pair pgvector semantic retrieval with strict source grounding so answers stay tied to real documents.',
  },
  {
    title: 'Clear scope & communication',
    description:
      'Projects start by clarifying requirements, complexity, and technical constraints so features are scoped honestly from day one.',
  },
] as const;
