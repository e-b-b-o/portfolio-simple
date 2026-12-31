import * as React from 'react';
import { PROJECTS } from '@/data/projects';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { ProjectCard } from '@/features/projects/ProjectCard';

/** Selected Work showcase on the homepage (4 verified projects in a 2x2 grid). */
export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-white py-20 md:py-24 xl:py-[120px] px-4 md:px-5"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <Reveal>
          <SectionHeader
            eyebrow="Selected Work"
            headingPrimary="Selected projects"
            headingMuted="& what they solve."
            description="Full-stack web applications and AI-enabled systems built with TypeScript, Next.js, React, NestJS, Express, and PostgreSQL."
            ctaLabel="See all projects"
            ctaHref="/projects"
          />
        </Reveal>

        <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-5">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
