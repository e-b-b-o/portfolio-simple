import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download, Eye } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume';
import { SITE_CONFIG } from '@/data/site';
import { ActionButton } from '@/components/ui/ActionButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';

/**
 * Dedicated Resume section designed with the reference's native visual language:
 * - Two-tone JetBrains Mono section header + blue eyebrow dot
 * - Hairline-divided editorial rows for Experience & Education (matching /about)
 * - Clean #FFFFFF cards with bordered uppercase mono pill badges
 * - Scramble ActionButton controls for View Resume and Download Resume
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
            description="Verified education, internship experience, and core technical stack directly from my CV."
            ctaLabel="Full resume page"
            ctaHref="/resume"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Sticky Editorial Summary + View/Download Controls */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-[18px] border border-[#e4e4e7] p-6 sm:p-7 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#52525b] border border-[#e4e4e7] bg-[#fafafa] rounded-[6px] px-2.5 py-1">
                CURRICULUM VITAE
              </span>
              <span className="font-mono text-[11px] font-medium text-[#52525b]">
                {RESUME_DATA.location}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="ref-service-title text-[22px] sm:text-[24px] text-[#18181b]">
                {RESUME_DATA.fullName}
              </h3>
              <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-[#52525b]">
                {RESUME_DATA.headline}
              </p>
            </div>

            <p className="font-sans text-[15px] leading-[1.6] text-[#3f3f46]">
              {RESUME_DATA.summary}
            </p>

            {/* Primary Resume Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#e4e4e7]">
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
          </Reveal>

          {/* Right Column: Hairline Experience/Education Rows + Skills Matrix */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <Reveal delay={0.06}>
              <div className="bg-white rounded-[18px] border border-[#e4e4e7] p-6 sm:p-7 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#52525b] border border-[#e4e4e7] bg-[#fafafa] rounded-[6px] px-2.5 py-1">
                    EXPERIENCE &amp; EDUCATION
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
                  <div className="py-4 flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-sans text-[17px] font-medium text-[#18181b]">
                        {RESUME_DATA.experience.role}
                      </h4>
                      <span className="font-mono text-[12px] text-[#52525b]">
                        {RESUME_DATA.experience.duration}
                      </span>
                    </div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.03em] text-[#52525b]">
                      {RESUME_DATA.experience.organization} &middot; {RESUME_DATA.experience.project}
                    </p>
                    <p className="font-sans text-[14px] leading-[1.6] text-[#3f3f46]">
                      {RESUME_DATA.experience.summary}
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
            </Reveal>

            <Reveal delay={0.12}>
              <div className="bg-white rounded-[18px] border border-[#e4e4e7] p-6 sm:p-7 flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-[#e4e4e7] pb-4">
                  <span className="inline-flex items-center font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#52525b] border border-[#e4e4e7] bg-[#fafafa] rounded-[6px] px-2.5 py-1">
                    TECHNICAL SKILLS
                  </span>
                  <span className="font-mono text-[11px] text-[#52525b]">
                    {RESUME_DATA.email}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {RESUME_DATA.skills.map((group) => (
                    <div key={group.category} className="flex flex-col gap-2">
                      <h4 className="font-mono text-[12px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                        {group.category}
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="font-mono text-[11px] font-medium text-[#3f3f46] bg-[#f4f4f5] border border-[#e4e4e7] rounded-[6px] px-2 py-0.5"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
