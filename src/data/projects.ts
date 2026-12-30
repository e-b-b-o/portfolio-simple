import type { ProjectItem } from '@/types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'lernivox',
    title: 'Lernivox',
    category: 'AI & FULL-STACK WORKSPACE',
    status: 'In development',
    summary:
      'Document-first learning platform turning uploaded textbooks and study materials into interactive workspaces with grounded AI tutoring.',
    description:
      'Building a document-first learning platform that turns users’ own books and study materials into interactive study workspaces with source-grounded AI tutoring, semantic retrieval, chapter- and page-range quizzes, spaced-repetition flashcards, study plans, and progress tracking.',
    role: 'Full-Stack Developer',
    stack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Prisma',
      'pgvector',
      'Redis',
      'BullMQ',
      'Gemini',
    ],
    features: [
      'Source-grounded AI tutoring constrained to retrieved document passages with citation verification',
      'Asynchronous document ingestion and semantic chunk indexing using BullMQ, Redis, and pgvector',
      'Interactive workspace combining a native reader, chapter- and page-range quizzes, and spaced-repetition flashcards',
      'Structured study plans and learner progress tracking across uploaded books and notes',
    ],
    image: '/images/projects/lernivox.webp',
    imageAlt: 'Lernivox desktop and mobile interface mockup showing the document-first AI study platform',
    liveUrl: 'https://lernivox.vercel.app/',
    githubUrl: 'https://github.com/e-b-b-o/lernivox',
    caseDetail: {
      problem:
        'Open-ended AI chat often fabricates citations or drifts away from the user’s actual textbook, while heavy PDFs in standard browser embeds break text selection and navigation across study tools.',
      whatIBuilt:
        'Designed a TypeScript monorepo separating the Next.js 15 workspace frontend, a modular NestJS API, and asynchronous BullMQ workers on Redis. Uploaded documents are chunked, embedded, and indexed in PostgreSQL with pgvector so AI tutoring, quizzes, and flashcards stay grounded in the user’s material.',
      engineeringHighlights: [
        'Delimited retrieved passages inside tutor prompts and validated citation markers against retrieved chunks',
        'Built asynchronous BullMQ ingestion pipelines for document parsing, chunking, and embedding generation',
        'Connected chapter- and page-range quizzes, spaced-repetition flashcards, and study plans to one unified workspace',
      ],
    },
  },
  {
    slug: 'wedonate',
    title: 'WeDonate',
    category: 'CIVIC PLATFORM & RAG',
    status: 'ASTO Internship Project',
    summary:
      'Multilingual community-support platform for Adama City connecting donors, organizations, local administrators, and residents seeking aid.',
    description:
      'Built during a two-month Software Engineering internship at Adama Smart City (ASTO). A multilingual community-support platform for Adama City connecting donors, organizations, local administrators, and residents seeking assistance, featuring role-based workflows, payment tracking, and a Gemini-powered RAG assistant.',
    role: 'Software Engineering Intern at Adama Smart City (ASTO)',
    stack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Prisma',
      'PostgreSQL',
      'pgvector',
      'Gemini',
      'Chapa',
    ],
    features: [
      'Multilingual citizen and donor workflows connecting residents, organizations, and local administrators',
      'Role-based campaign creation, support-request submission, and administrative verification pipelines',
      'Donation management and payment tracking integrated with Chapa',
      'Gemini-powered RAG assistant grounded in operational platform knowledge using pgvector',
    ],
    image: '/images/projects/wedonate.webp',
    imageAlt: 'WeDonate desktop and mobile portal mockup showing municipal donation campaigns and AI assistant',
    liveUrl: 'https://we-donate-adama.vercel.app/',
    githubUrl: 'https://github.com/e-b-b-o/we-donate-adama',
    caseDetail: {
      problem:
        'Community relief efforts across Adama City needed transparent coordination between donors, organizations, local administrators, and residents seeking assistance, alongside accurate guidance on platform workflows.',
      whatIBuilt:
        'Implemented role-based campaign and support-request workflows, donation management, Chapa payment tracking, and a Gemini-powered RAG assistant backed by PostgreSQL and pgvector so users and staff receive answers grounded in operational knowledge.',
      engineeringHighlights: [
        'Structured role-based access and multi-step approval workflows across community campaigns and aid requests',
        'Integrated Chapa payment tracking and Prisma/PostgreSQL persistence for auditable donation records',
        'Partitioned pgvector retrieval queries by user role so the RAG assistant surfaces appropriate operational guidance',
      ],
    },
  },
  {
    slug: 'gelana-inventory',
    title: 'Gelana Inventory & Sales',
    category: 'RETAIL INVENTORY & POS',
    status: 'Completed',
    summary:
      'Multi-branch retail inventory and point-of-sale system coordinating stock transfers, checkout, shift reconciliation, and reporting.',
    description:
      'Developed a multi-branch retail inventory and POS system to coordinate stock and sales across branches. Implemented branch-scoped access, point-of-sale checkout, stock transfers, returns, inventory adjustments, shift reconciliation, and sales and inventory reporting.',
    role: 'Full-Stack Developer',
    stack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express 5',
      'Drizzle ORM',
      'PostgreSQL',
    ],
    features: [
      'Branch-scoped access control separating owner oversight from branch-level point-of-sale operations',
      'Point-of-sale checkout, returns handling, stock transfers, and auditable inventory adjustments',
      'Shift cash reconciliation tracking expected versus counted totals at register closing',
      'Sales and inventory reporting built on transactional PostgreSQL queries via Drizzle ORM',
    ],
    image: '/images/projects/gelana.webp',
    imageAlt: 'Gelana multi-branch inventory and owner dashboard desktop and mobile mockup',
    liveUrl: 'https://gelana-inventory-and-sales-manageme.vercel.app/',
    githubUrl: 'https://github.com/e-b-b-o/gelana-inventory-and-sales-management-system',
    caseDetail: {
      problem:
        'Retail operations across multiple branches struggle when stock counts, inter-branch transfers, returns, and cash drawer closings live in disconnected tools without transactional consistency.',
      whatIBuilt:
        'Engineered a full-stack retail inventory and POS platform using React 19, Express 5, Drizzle ORM, and PostgreSQL. Every sale, transfer, adjustment, and return updates branch balances atomically inside database transactions.',
      engineeringHighlights: [
        'Enforced deterministic product lock ordering during concurrent POS checkouts to avoid row-lock deadlocks',
        'Built branch-scoped authorization and shift reconciliation workflows with discrepancy visibility',
        'Implemented inter-branch transfer approval states and net return validation against historical discounts',
      ],
    },
  },
  {
    slug: 'gelana-stationary',
    title: 'Gelana Stationary & Repair',
    category: 'E-COMMERCE & REPAIR BOOKING',
    status: 'Completed',
    summary:
      'Full-stack e-commerce storefront and device-repair booking platform with cart, checkout, order tracking, and admin workflows.',
    description:
      'Built a full-stack e-commerce and repair-booking platform for a stationery and device-repair shop. Implemented product discovery, cart and checkout, order history, customer accounts, repair bookings, and admin workflows supported by JWT authentication, role-based access, request validation, and cloud image uploads.',
    role: 'Full-Stack Developer',
    stack: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express 5',
      'PostgreSQL',
      'JWT',
      'Zod',
      'Cloudinary',
    ],
    features: [
      'Product catalog discovery, shopping cart, transactional checkout, and customer order history',
      'Dedicated device-repair booking flow and status tracking alongside retail purchases',
      'Admin management workflows backed by JWT authentication, role-based access, and Zod validation',
      'Cloud image uploads and media delivery powered by Cloudinary',
    ],
    image: '/images/projects/gelana-stationary.webp',
    imageAlt: 'Gelana Stationary and Laptop Repair desktop and mobile storefront mockup',
    liveUrl: 'https://gelana-stationary-and-repair.vercel.app/',
    githubUrl: 'https://github.com/e-b-b-o/gelana-stationary-and-repair',
    caseDetail: {
      problem:
        'A stationery and device-repair shop needed one unified web application where customers can browse and buy products online while also scheduling and tracking hardware repairs.',
      whatIBuilt:
        'Built a React 19 + Vite storefront paired with an Express 5 and PostgreSQL backend. Customers manage accounts, place orders, and book repairs in one interface while admins manage catalog inventory, orders, and repair tickets securely.',
      engineeringHighlights: [
        'Atomic PostgreSQL checkout transactions computing server-side totals, snapshotting prices, and deducting stock',
        'Zod request validation across API endpoints paired with JWT authentication and role-based route protection',
        'Cloudinary upload integration for persistent product media and responsive storefront delivery',
      ],
    },
  },
];
