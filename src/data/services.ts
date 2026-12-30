import type { ServiceOffering } from '@/types/portfolio';

export const SERVICES: ServiceOffering[] = [
  {
    id: 'fullstack-web-apps',
    badge: 'FULL-STACK WEB APPS',
    title: 'End-to-end web applications built with Next.js, React, TypeScript, and PostgreSQL.',
    description:
      'From responsive storefronts and multi-branch dashboards to role-based SaaS workspaces, I design and build complete web applications ready for production use.',
    capabilities: [
      'Next.js App Router & React 19 interfaces',
      'Responsive Tailwind CSS component systems',
      'Authentication, sessions & role-based workflows',
      'Checkout, bookings & admin dashboards',
    ],
    pricingNote: 'Pricing depends on project scope.',
    pricingFactors: ['Requirements', 'Complexity', 'Features', 'Technical scope'],
    ctaLabel: 'Discuss your project',
    ctaHref: '/contact?service=fullstack-web-apps',
    visualType: 'fullstack',
  },
  {
    id: 'ai-rag-systems',
    badge: 'AI & RAG INTEGRATION',
    title: 'Source-grounded AI assistants, document ingestion, and semantic retrieval with pgvector.',
    description:
      'Practical AI workflows built around real documents and operational data—pairing LLM APIs with PostgreSQL vector search and asynchronous processing.',
    capabilities: [
      'Gemini & LLM workflow integration',
      'Document chunking & embeddings',
      'PostgreSQL pgvector semantic retrieval',
      'BullMQ & Redis background queues',
    ],
    pricingNote: 'Pricing depends on project scope.',
    pricingFactors: ['Requirements', 'Data pipeline', 'Retrieval depth', 'Integrations'],
    ctaLabel: 'Discuss your project',
    ctaHref: '/contact?service=ai-rag-systems',
    visualType: 'ai-rag',
  },
  {
    id: 'backend-api-databases',
    badge: 'BACKEND & DATABASES',
    title: 'Modular REST APIs, relational data modeling, and transactional business logic.',
    description:
      'Structured NestJS and Express.js backends backed by clean PostgreSQL schemas, input validation, and reliable payment or inventory workflows.',
    capabilities: [
      'NestJS & Express 5 REST APIs',
      'PostgreSQL, Prisma & Drizzle ORM',
      'Zod request validation & JWT auth',
      'Atomic transactions & payment tracking',
    ],
    pricingNote: 'Pricing depends on project scope.',
    pricingFactors: ['API surface', 'Schema complexity', 'Security rules', 'Overall scope'],
    ctaLabel: 'Discuss your project',
    ctaHref: '/contact?service=backend-api-databases',
    visualType: 'api-db',
  },
];
