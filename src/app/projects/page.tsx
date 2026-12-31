import type { Metadata } from 'next';
import { PROJECTS } from '@/data/projects';
import { ProjectCard } from '@/features/projects/ProjectCard';
import { Reveal } from '@/components/animations/Reveal';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected full-stack web applications and AI-powered platforms built by Ebisa Getachew, including Lernivox, WeDonate, Gelana Inventory & Sales, and Gelana Stationary & Repair.',
};

export default function ProjectsPage() {
  return (
    <div className="bg-white pt-28 md:pt-36 pb-20 md:pb-28 px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="ref-display-h1 text-[40px] sm:text-[48px] md:text-[56px] text-[#18181b]">
              All <span className="text-[#71717a]">projects.</span>
            </h1>
            <p className="font-sans text-[15px] leading-[1.6] text-[#52525b] max-w-[420px]">
              Full-stack products and AI-enabled web applications spanning TypeScript, Next.js,
              React, NestJS, Express, and PostgreSQL.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-5">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
