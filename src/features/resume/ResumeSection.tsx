import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download, Eye } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume';
import { SITE_CONFIG } from '@/data/site';
import { ActionButton } from '@/components/ui/ActionButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';

/**
 * Editorial Resume summary integrated into a single cohesive CV sheet
 * with verified credentials and View/Download PDF actions.
 */
export function ResumeSection() {
  return (
    <section
      id="resume"
      className="bg-[#f4f4f5] py-20 md:py-24 xl:py-[120px] px-4 md:px-5 border-t border-[#e4e4e7]/70"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <Reveal>
          <SectionHeader
            eyebrow="Resume"
            headingPrimary="Background &"
            headingMuted="credentials."
            description="Verified education, internship history, and core stack from my CV."
            ctaLabel="Full resume page"
            ctaHref="/resume"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="bg-white rounded-[18px] border border-[#e4e4e7]/80 p-6 sm:p-8 lg:p-10 flex flex-col gap-8">
            {/* Header Row: Identity + Resume PDF Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#e4e4e7] pb-6">
              <div className="flex flex-col gap-1.5">
                <h3 className="ref-service-title text-[24px] sm:text-[28px] text-[#18181b]">
                  {RESUME_DATA.fullName}
                </h3>
                <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-[#52525b]">
                  {RESUME_DATA.headline} &middot; {RESUME_DATA.location}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <ActionButton
                  href={SITE_CONFIG.resumePdfUrl}
                  external
                  variant="dark"
                  size="md"
                  icon={<Eye className="w-3.5 h-3.5" aria-hidden="true" />}
                  aria-label="View Resume (PDF)"
                >
                  View Resume
                </ActionButton>
                <ActionButton
                  href={SITE_CONFIG.resumePdfUrl}
                  download={SITE_CONFIG.resumeDownloadFilename}
                  variant="secondary"
                  size="md"
                  icon={<Download className="w-3.5 h-3.5 text-[#18181b]" aria-hidden="true" />}
                  aria-label="Download Resume (PDF)"
                >
                  Download Resume
                </ActionButton>
              </div>
            </div>

            {/* Body: Editorial Split for Experience/Education & Technical Stack */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-7 flex flex-col gap-6">
                <p className="font-sans text-[15px] leading-[1.6] text-[#3f3f46]">
                  {RESUME_DATA.summary}
                </p>

                <div className="divide-y divide-[#e4e4e7] border-t border-[#e4e4e7]">
                  <div className="py-4 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-sans text-[17px] font-medium text-[#18181b]">
                        {RESUME_DATA.experience.role}
                      </h4>
                      <span className="font-mono text-[12px] text-[#52525b]">
                        {RESUME_DATA.experience.duration}
                      </span>
                    </div>
                    <p className="font-mono text-[12px] text-[#52525b]">
                      {RESUME_DATA.experience.organization} &middot; {RESUME_DATA.experience.project}
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col gap-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-sans text-[17px] font-medium text-[#18181b]">
                        {RESUME_DATA.education.degree}
                      </h4>
                      <span className="font-mono text-[12px] text-[#52525b]">
                        {RESUME_DATA.education.status}
                      </span>
                    </div>
                    <p className="font-sans text-[14px] text-[#52525b]">
                      {RESUME_DATA.education.institution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-[#e4e4e7] lg:pl-8 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#52525b]">
                    Technical Stack
                  </span>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-[#18181b] hover:text-[#2563eb] transition-colors"
                  >
                    Preview CV
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="divide-y divide-[#e4e4e7] border-t border-[#e4e4e7]">
                  {RESUME_DATA.skills.map((group) => (
                    <div key={group.category} className="py-2.5 flex flex-col gap-0.5">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                        {group.category}
                      </span>
                      <span className="font-sans text-[13px] leading-[1.5] text-[#52525b]">
                        {group.items.join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
