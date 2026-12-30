import type { Metadata } from 'next';
import Image from 'next/image';
import { Download, ExternalLink, Eye } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume';
import { SITE_CONFIG } from '@/data/site';
import { ActionButton } from '@/components/ui/ActionButton';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Curriculum Vitae and Resume of Ebisa Getachew — Full-Stack Developer and Software Engineering Student.',
};

export default function ResumePage() {
  return (
    <div className="bg-white pt-28 md:pt-36 pb-24 px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
        {/* Header & Primary Resume Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#e4e4e7] pb-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#71717a]">
              Curriculum Vitae
            </span>
            <h1 className="ref-display-h1 text-[40px] sm:text-[48px] md:text-[56px] text-[#18181b]">
              Ebisa <span className="text-[#71717a]">Resume.</span>
            </h1>
            <p className="font-mono text-[13px] text-[#52525b]">
              {RESUME_DATA.headline} &middot; {RESUME_DATA.location} &middot; {RESUME_DATA.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ActionButton
              href={SITE_CONFIG.resumePdfUrl}
              external
              variant="dark"
              size="lg"
              icon={<Eye className="w-4 h-4" aria-hidden="true" />}
              aria-label="View Resume (PDF)"
            >
              View Resume
            </ActionButton>
            <ActionButton
              href={SITE_CONFIG.resumePdfUrl}
              download={SITE_CONFIG.resumeDownloadFilename}
              variant="secondary"
              size="lg"
              icon={<Download className="w-4 h-4" aria-hidden="true" />}
              aria-label="Download Resume (PDF)"
            >
              Download Resume
            </ActionButton>
          </div>
        </div>

        {/* Structured Web CV */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <section className="bg-[#f4f4f5] rounded-[16px] p-6 flex flex-col gap-2">
              <h2 className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#71717a]">
                Professional Profile
              </h2>
              <p className="font-sans text-[15px] leading-[1.65] text-[#18181b]">
                {RESUME_DATA.summary}
              </p>
            </section>

            <section className="bg-[#f4f4f5] rounded-[16px] p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#71717a]">
                  Experience
                </h2>
                <span className="font-mono text-[12px] text-[#52525b]">
                  {RESUME_DATA.experience.duration}
                </span>
              </div>
              <div>
                <h3 className="font-sans text-[18px] font-medium text-[#18181b]">
                  {RESUME_DATA.experience.role} &mdash; {RESUME_DATA.experience.organization}
                </h3>
                <p className="font-mono text-[12px] text-[#52525b] mt-0.5">
                  {RESUME_DATA.experience.project}
                </p>
              </div>
              <p className="font-sans text-[14px] leading-[1.6] text-[#3f3f46]">
                {RESUME_DATA.experience.summary}
              </p>
            </section>

            <section className="bg-[#f4f4f5] rounded-[16px] p-6 flex flex-col gap-4">
              <h2 className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#71717a]">
                Selected Projects
              </h2>
              <div className="flex flex-col gap-4 divide-y divide-[#e4e4e7]">
                {RESUME_DATA.selectedProjects.map((proj, idx) => (
                  <div key={proj.name} className={idx > 0 ? 'pt-4' : ''}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-sans text-[16px] font-medium text-[#18181b]">
                        {proj.name}
                      </h3>
                      <div className="flex items-center gap-3 font-mono text-[12px]">
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#52525b] hover:text-[#18181b] underline"
                        >
                          GitHub
                        </a>
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#18181b] hover:text-[#2563eb] underline inline-flex items-center gap-0.5"
                        >
                          Live Demo
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                    <p className="font-mono text-[12px] text-[#71717a] mt-0.5">
                      {proj.subtitle}
                      {proj.status ? ` · ${proj.status}` : ''}
                    </p>
                    <p className="font-sans text-[14px] leading-[1.55] text-[#3f3f46] mt-2">
                      {proj.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-[#f4f4f5] rounded-[16px] p-6 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#71717a]">
                  Education
                </h2>
                <span className="font-mono text-[12px] text-[#52525b]">
                  {RESUME_DATA.education.status}
                </span>
              </div>
              <h3 className="font-sans text-[17px] font-medium text-[#18181b]">
                {RESUME_DATA.education.degree}
              </h3>
              <p className="font-sans text-[14px] text-[#52525b]">
                {RESUME_DATA.education.institution}
              </p>
            </section>
          </div>

          {/* Right Column: Technical Skills & Embedded PDF Preview */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <section className="bg-[#f4f4f5] rounded-[16px] p-6 flex flex-col gap-4">
              <h2 className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#71717a]">
                Technical Skills
              </h2>
              <div className="flex flex-col gap-4">
                {RESUME_DATA.skills.map((group) => (
                  <div key={group.category} className="flex flex-col gap-1.5">
                    <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[11px] font-medium text-[#3f3f46] bg-white border border-[#e4e4e7] rounded-[6px] px-2 py-0.5"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-[#f4f4f5] rounded-[16px] p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#71717a]">
                  Original PDF Preview
                </span>
                <a
                  href={SITE_CONFIG.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] font-medium text-[#18181b] hover:text-[#2563eb] underline inline-flex items-center gap-1"
                >
                  Open full PDF
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
              <a
                href={SITE_CONFIG.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open full Resume PDF in new tab"
                className="group relative block w-full aspect-[8.5/11] rounded-[10px] overflow-hidden bg-white border border-[#e4e4e7]"
              >
                <Image
                  src="/images/resume-preview.webp"
                  alt="Page 1 preview of Ebisa Getachew CV PDF"
                  fill
                  sizes="(max-width: 1023px) 100vw, 480px"
                  className="object-contain object-top transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </a>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
