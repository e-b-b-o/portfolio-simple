import type { ServiceOffering } from '@/types/portfolio';

export const SERVICES: ServiceOffering[] = [
  {
    id: 'fullstack-web-apps',
    badge: 'FULL-STACK WEB APPS',
    title: 'Complete web applications built from interface to database.',
    description:
      'Responsive storefronts, dashboards, and role-based web apps built for production workflows.',
    capabilities: [
      'Next.js App Router & React UI systems',
      'TypeScript workflows, auth & role access',
      'Checkout, bookings & PostgreSQL persistence',
    ],
    pricingNote: 'Pricing depends on project scope.',
    pricingFactors: ['Requirements', 'Complexity', 'Overall scope'],
    ctaLabel: 'Discuss your project',
    ctaHref: '/contact?service=fullstack-web-apps',
    visualType: 'fullstack',
  },
  {
    id: 'ai-rag-systems',
    badge: 'AI & RAG INTEGRATION',
    title: 'Source-grounded AI assistants tied to your real documents.',
    description:
      'Practical document ingestion and semantic search built around real operational records.',
    capabilities: [
      'Gemini workflows anchored in retrieved text',
      'Document chunking & BullMQ pipelines',
      'PostgreSQL pgvector semantic retrieval',
    ],
    pricingNote: 'Pricing depends on project scope.',
    pricingFactors: ['Data pipeline', 'Retrieval depth', 'Integrations'],
    ctaLabel: 'Discuss your project',
    ctaHref: '/contact?service=ai-rag-systems',
    visualType: 'ai-rag',
  },
  {
    id: 'backend-api-databases',
    badge: 'BACKEND & DATABASES',
    title: 'Structured REST APIs and transactional PostgreSQL systems.',
    description:
      'Modular NestJS and Express backends with clean relational schemas and strict validation.',
    capabilities: [
      'NestJS & Express REST API architecture',
      'PostgreSQL with Prisma & Drizzle ORM',
      'Zod validation, JWT auth & atomic writes',
    ],
    pricingNote: 'Pricing depends on project scope.',
    pricingFactors: ['API surface', 'Schema complexity', 'Security rules'],
    ctaLabel: 'Discuss your project',
    ctaHref: '/contact?service=backend-api-databases',
    visualType: 'api-db',
  },
];
