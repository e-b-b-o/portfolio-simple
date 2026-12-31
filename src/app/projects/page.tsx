import type { Metadata } from 'next';
import { PROJECTS } from '@/data/projects';
import { ProjectCard } from '@/features/projects/ProjectCard';
import { PageSplitHeader } from '@/components/layout/PageSplitHeader';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected full-stack web applications and AI-powered platforms built by Ebisa Getachew, including Lernivox, WeDonate, Gelana Inventory & Sales, and Gelana Stationary & Repair.',
};

export default function ProjectsPage() {
  return (
    <div className="bg-[#fafafa] pt-28 min-[810px]:pt-[160px] pb-20 min-[810px]:pb-[120px] px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12 min-[810px]:gap-[72px]">
        <div className="flex flex-col gap-4">
          <PageSplitHeader primary="All" muted="Projects." />
          <p className="font-sans text-[15px] leading-[1.6] text-[#52525b] max-w-[520px]">
            Full-stack products and AI-enabled web applications spanning TypeScript, Next.js,
            React, NestJS, Express, and PostgreSQL.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-5">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
