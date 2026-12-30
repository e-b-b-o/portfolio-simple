import type { FaqItem } from '@/types/portfolio';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-capabilities',
    question: 'WHAT TYPES OF APPLICATIONS DO YOU BUILD?',
    answer:
      'I build full-stack web applications, multi-role platforms, dashboards, e-commerce and booking portals, and AI-powered applications with retrieval-augmented generation (RAG). My focus is on practical, complete products built with TypeScript, Next.js, React, NestJS, Express.js, and PostgreSQL.',
  },
  {
    id: 'faq-stack',
    question: 'WHAT TECHNOLOGIES DO YOU WORK WITH MOST?',
    answer:
      'On the frontend I work primarily with TypeScript, Next.js, React, and Tailwind CSS. On the backend and data layer I use Node.js, NestJS, Express.js, PostgreSQL, Prisma, Drizzle ORM, Redis, and BullMQ, along with pgvector and LLM APIs such as Gemini for AI-enabled workflows.',
  },
  {
    id: 'faq-pricing',
    question: 'HOW DOES PROJECT PRICING WORK?',
    answer:
      'Pricing depends on project scope rather than fixed template packages. Final cost is determined after discussing your project requirements, technical complexity, features, integrations, and overall scope so the estimate matches what actually needs to be built.',
  },
  {
    id: 'faq-process',
    question: 'HOW DO YOU APPROACH A NEW PROJECT?',
    answer:
      'I start by clarifying the core workflows, user roles, data model, and technical constraints. From there I structure the relational database and API contracts alongside the UI so frontend components and backend endpoints stay consistent and type-safe throughout development.',
  },
  {
    id: 'faq-ai',
    question: 'CAN YOU INTEGRATE AI OR DOCUMENT SEARCH INTO AN EXISTING APP?',
    answer:
      'Yes. I have built Gemini-powered RAG workflows with PostgreSQL and pgvector, including asynchronous document ingestion queues with BullMQ and Redis as well as role-scoped retrieval and source citation grounding.',
  },
  {
    id: 'faq-contact',
    question: 'HOW CAN WE GET IN TOUCH TO DISCUSS WORK OR OPPORTUNITIES?',
    answer:
      'You can email me directly at ebisagetachew1243@gmail.com, use the contact form on the Contact page, or connect via GitHub and LinkedIn. Share a brief overview of your project, role, or requirements and we can discuss next steps.',
  },
];
