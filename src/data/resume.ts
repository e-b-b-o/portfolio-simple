import type { ResumeData } from '@/types/portfolio';

export const RESUME_DATA: ResumeData = {
  fullName: 'Ebisa Getachew',
  headline: 'Full-Stack Developer | Software Engineering Student',
  location: 'Ethiopia',
  phone: '+251920069112',
  email: 'ebisagetachew1243@gmail.com',
  summary:
    'Software Engineering student and Full-Stack Developer focused on building modern, AI-powered web applications. Works across responsive frontend experiences, backend APIs, relational databases, and AI-enabled workflows using TypeScript, Next.js, React, NestJS, and PostgreSQL. Brings hands-on experience building full-stack products and completed a two-month Software Engineering internship at Adama Smart City (ASTO).',
  education: {
    institution: 'Adama Science and Technology University (ASTU)',
    degree: 'B.Sc. Software Engineering',
    status: 'In progress',
  },
  experience: {
    role: 'Software Engineering Intern',
    organization: 'Adama Smart City (ASTO)',
    duration: '2-month internship',
    project: 'WeDonate — Community donation and support platform',
    summary:
      'Built a multilingual community-support platform for Adama City, connecting donors, organizations, local administrators, and residents seeking assistance. Implemented role-based campaign and support-request workflows, donation management, payment tracking, and a Gemini-powered RAG assistant grounded in operational knowledge.',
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
  },
  skills: [
    {
      category: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frontend',
      items: ['Next.js', 'React', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      items: ['NestJS', 'Node.js', 'Express.js', 'REST APIs', 'Authentication'],
    },
    {
      category: 'Databases & Processing',
      items: ['PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'pgvector'],
    },
    {
      category: 'AI Application Development',
      items: ['LLM integration', 'RAG', 'Embeddings', 'Semantic retrieval'],
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'Linux', 'Postman'],
    },
  ],
  selectedProjects: [
    {
      name: 'Lernivox',
      subtitle: 'AI-powered document-first learning platform',
      status: 'In development',
      summary:
        'Building a document-first learning platform that turns users’ own books and study materials into interactive workspaces. Developing source-grounded AI tutoring, asynchronous document ingestion and semantic retrieval, chapter- and page-range quizzes, spaced-repetition flashcards, study plans, and progress tracking.',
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
      githubUrl: 'https://github.com/e-b-b-o/lernivox',
      liveUrl: 'https://lernivox.vercel.app/',
    },
    {
      name: 'Gelana Inventory & Sales Management System',
      subtitle: 'Multi-branch retail inventory and POS system',
      summary:
        'Developed a multi-branch retail inventory and POS system to coordinate stock and sales across branches. Implemented branch-scoped access, point-of-sale checkout, stock transfers, returns, inventory adjustments, shift reconciliation, and sales and inventory reporting.',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express 5', 'Drizzle ORM', 'PostgreSQL'],
      githubUrl: 'https://github.com/e-b-b-o/gelana-inventory-and-sales-management-system',
      liveUrl: 'https://gelana-inventory-and-sales-manageme.vercel.app/',
    },
    {
      name: 'Gelana Stationary & Repair',
      subtitle: 'E-commerce and device-repair platform',
      summary:
        'Built a full-stack e-commerce and repair-booking platform for a stationery and device-repair shop. Implemented product discovery, cart and checkout, order history, customer accounts, repair bookings, and admin workflows, supported by JWT authentication, role-based access, request validation, and cloud image uploads.',
      stack: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js', 'Express 5', 'PostgreSQL', 'JWT', 'Zod', 'Cloudinary'],
      githubUrl: 'https://github.com/e-b-b-o/gelana-stationary-and-repair',
      liveUrl: 'https://gelana-stationary-and-repair.vercel.app/',
    },
  ],
};
