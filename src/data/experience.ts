import type { ExperienceEntry } from '@/types/portfolio';

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'asto-internship',
    organization: 'Adama Smart City (ASTO)',
    role: 'Software Engineering Intern',
    period: '2-month internship',
    type: 'Internship',
    projectTitle: 'WeDonate — Community Donation and Support Platform',
    summary:
      'Built a multilingual community-support platform for Adama City connecting donors, organizations, local administrators, and residents seeking assistance.',
    highlights: [
      'Implemented role-based campaign and support-request workflows across donors, organizations, local administrators, and residents.',
      'Built donation management and payment tracking integrated with Chapa.',
      'Developed a Gemini-powered RAG assistant grounded in operational platform knowledge using PostgreSQL and pgvector.',
    ],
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
  {
    id: 'astu-bsc',
    organization: 'Adama Science and Technology University (ASTU)',
    role: 'B.Sc. Software Engineering',
    period: 'In progress',
    type: 'Education',
    summary:
      'Pursuing a Bachelor of Science in Software Engineering alongside building full-stack web applications and AI-enabled systems.',
    highlights: [
      'Focused on software engineering fundamentals, relational database systems, web architecture, and full-stack product development.',
      'Applied coursework directly across production-oriented projects including Lernivox, Gelana Inventory & Sales, and Gelana Stationary & Repair.',
    ],
    stack: ['TypeScript', 'Java', 'Python', 'SQL', 'Next.js', 'NestJS', 'PostgreSQL'],
  },
];
