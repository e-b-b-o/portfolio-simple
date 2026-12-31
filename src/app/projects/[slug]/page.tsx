import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Check, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { ActionButton } from '@/components/ui/ActionButton';
import { SmartBackButton } from '@/components/navigation/SmartBackButton';
import { Reveal } from '@/components/animations/Reveal';
import { BlobImageReveal } from '@/components/animations/BlobImageReveal';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} — Ebisa Getachew`,
      description: project.summary,
      images: [{ url: project.image, width: 1296, height: 800, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div className="bg-[#f4f4f5] pt-28 min-[810px]:pt-[160px] pb-20 min-[810px]:pb-[120px] px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Sticky Left Column matching reference case-study detail layout */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-6">
          <SmartBackButton
            fallbackHref="/projects"
            storageKey="projects_origin"
            label="Back to projects"
          />

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#52525b]">
              {project.category}
            </span>
            <h1 className="ref-service-title text-[28px] sm:text-[32px] text-[#18181b]">
              {project.title}
            </h1>
            <p className="font-sans text-[15px] leading-[1.6] text-[#52525b]">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#e4e4e7]">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#52525b]">
                Role
              </span>
              <span className="font-sans text-[14px] font-medium text-[#18181b]">
                {project.role}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#52525b]">
                Status
              </span>
              <span className="font-sans text-[14px] font-medium text-[#18181b]">
                {project.status}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <ActionButton
              href={project.liveUrl}
              external
              variant="dark"
              size="md"
              trailingIcon={<ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />}
            >
              Live Demo
            </ActionButton>
            <ActionButton
              href={project.githubUrl}
              external
              variant="light"
              size="md"
              className="bg-white"
              icon={<Github className="w-3.5 h-3.5" aria-hidden="true" />}
            >
              GitHub
            </ActionButton>
          </div>
        </aside>

        {/* Right Column Showcase & Engineering Breakdown scrolling next to sticky sidebar */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          <div className="relative w-full aspect-[1.62] rounded-[16px] overflow-hidden bg-white p-1.5 border border-[#e4e4e7]/70">
            <div className="relative w-full h-full rounded-[12px] overflow-hidden bg-white">
              <BlobImageReveal className="w-full h-full">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 780px"
                  className="object-cover"
                />
              </BlobImageReveal>
            </div>
          </div>

          <Reveal>
            <section className="flex flex-col gap-3">
              <h2 className="ref-service-title text-[24px] sm:text-[28px] text-[#18181b]">
                The problem
              </h2>
              <p className="font-sans text-[16px] leading-[1.65] text-[#3f3f46]">
                {project.caseDetail.problem}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="flex flex-col gap-3">
              <h2 className="ref-service-title text-[24px] sm:text-[28px] text-[#18181b]">
                What I built
              </h2>
              <p className="font-sans text-[16px] leading-[1.65] text-[#3f3f46]">
                {project.caseDetail.whatIBuilt}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="flex flex-col gap-4">
              <h2 className="ref-service-title text-[24px] sm:text-[28px] text-[#18181b]">
                Key features &amp; implementation
              </h2>
              <ul className="grid grid-cols-1 gap-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="bg-white rounded-[12px] p-4 flex items-start gap-3 font-sans text-[15px] leading-[1.55] text-[#18181b]"
                  >
                    <Check className="w-4 h-4 text-[#2563eb] mt-1 shrink-0" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="flex flex-col gap-4">
              <h2 className="ref-service-title text-[24px] sm:text-[28px] text-[#18181b]">
                Engineering highlights
              </h2>
              <ul className="flex flex-col gap-2.5">
                {project.caseDetail.engineeringHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-sans text-[15px] leading-[1.6] text-[#3f3f46]"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mt-2 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="flex flex-col gap-3 pt-4 border-t border-[#e4e4e7]">
              <h2 className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#52525b]">
                Technologies used
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[12px] font-medium text-[#18181b] bg-white border border-[#e4e4e7] rounded-[8px] px-3 py-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
