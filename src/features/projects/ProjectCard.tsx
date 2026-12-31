import * as React from 'react';
import Image from 'next/image';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import { Reveal } from '@/components/animations/Reveal';
import { BlobImageReveal } from '@/components/animations/BlobImageReveal';
import { OriginTrackLink } from '@/components/navigation/OriginTrackLink';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

/**
 * Reference-matched project card:
 * #F4F4F5 surface, rounded-16px container, top title + uppercase monospace category,
 * 1.62:1 WebP showcase image with BlobImageReveal scroll mask and 1.04x smooth hover zoom.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Reveal delay={(index % 2) * 0.1}>
      <article className="group bg-[#f4f4f5] rounded-[16px] py-5 px-2 flex flex-col gap-5 transition-colors duration-300 hover:bg-[#ededf0] active:scale-[0.992]">
        {/* Card Header: row on desktop, column stack on mobile (< 810px) matching reference */}
        <div className="px-4 flex flex-col min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between gap-1.5 min-[810px]:gap-4">
          <h3 className="font-sans text-[20px] font-medium leading-[26px] tracking-[-0.01em] text-[#18181b]">
            <OriginTrackLink
              href={`/projects/${project.slug}`}
              storageKey="projects_origin"
              className="hover:text-[#2563eb] transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
            >
              {project.title}
            </OriginTrackLink>
          </h3>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-[#52525b] shrink-0">
            {project.category}
          </span>
        </div>

        {/* Project Showcase Image (1.62:1 aspect ratio) with Organic Blob Reveal & 1.04 Hover Zoom */}
        <OriginTrackLink
          href={`/projects/${project.slug}`}
          storageKey="projects_origin"
          aria-label={`Inspect ${project.title} case study`}
          className="relative block mx-2 aspect-[1.62] rounded-[10px] overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
        >
          <BlobImageReveal className="w-full h-full" delay={(index % 2) * 0.08}>
            <div className="relative w-full h-full transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 809px) calc(100vw - 48px), 574px"
                className="object-cover"
              />
            </div>
          </BlobImageReveal>

          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-[8px] bg-[#18181b]/85 backdrop-blur-sm text-white font-mono text-[11px] font-medium px-2.5 py-1.5 opacity-0 translate-y-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
            Case study
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </span>
        </OriginTrackLink>

        {/* Summary & Verified Links */}
        <div className="px-4 flex flex-col gap-3.5">
          <p className="font-sans text-[15px] leading-[1.5] text-[#3f3f46] min-h-[45px]">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#e4e4e7]">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] font-medium text-[#52525b] bg-white border border-[#e4e4e7] rounded-[6px] px-2 py-0.5"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-[#52525b] hover:text-[#18181b] transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                Code
                <span className="sr-only"> ({project.title} GitHub repository)</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-[#18181b] hover:text-[#2563eb] transition-colors"
              >
                Live
                <span className="sr-only"> ({project.title} live demo)</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
