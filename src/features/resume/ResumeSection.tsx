import * as React from 'react';
import { Download, Eye, GraduationCap, Briefcase, Code2 } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume';
import { SITE_CONFIG } from '@/data/site';
import { ActionButton } from '@/components/ui/ActionButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';

/**
 * Dedicated Resume section integrating Ebisa's verified CV details into the
 * reference's card system with working View Resume and Download Resume controls.
 */
export function ResumeSection() {
  return (
    <section
      id="resume"
      className="bg-[#f4f4f5] py-20 md:py-24 xl:py-[120px] px-4 md:px-5"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col gap-6">
          <SectionHeader
            eyebrow="Resume"
            headingPrimary="Background &"
            headingMuted="credentials."
            description="Verified education, internship experience, and core technical stack directly from my CV."
          />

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
              variant="light"
              size="lg"
              icon={<Download className="w-4 h-4 text-[#18181b]" aria-hidden="true" />}
              aria-label="Download Resume (PDF)"
            >
              Download Resume
            </ActionButton>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: Summary + Experience + Education */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <Reveal>
              <div className="bg-white rounded-[18px] border border-[#e4e4e7] p-6 sm:p-7 flex flex-col gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#71717a]">
                  Professional Profile
                </span>
                <p className="font-sans text-[15px] leading-[1.6] text-[#3f3f46]">
                  {RESUME_DATA.summary}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="bg-white rounded-[18px] border border-[#e4e4e7] p-6 sm:p-7 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#71717a]">
                    <Briefcase className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                    Experience
                  </span>
                  <span className="font-mono text-[12px] text-[#71717a]">
                    {RESUME_DATA.experience.duration}
                  </span>
                </div>
                <div>
                  <h3 className="font-sans text-[18px] font-medium text-[#18181b]">
                    {RESUME_DATA.experience.role}
                  </h3>
                  <p className="font-mono text-[13px] text-[#52525b]">
                    {RESUME_DATA.experience.organization}
                  </p>
                </div>
                <p className="font-sans text-[14px] leading-[1.55] text-[#52525b]">
                  {RESUME_DATA.experience.summary}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bg-white rounded-[18px] border border-[#e4e4e7] p-6 sm:p-7 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#71717a]">
                    <GraduationCap className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                    Education
                  </span>
                  <span className="font-mono text-[12px] text-[#71717a]">
                    {RESUME_DATA.education.status}
                  </span>
                </div>
                <h3 className="font-sans text-[18px] font-medium text-[#18181b]">
                  {RESUME_DATA.education.degree}
                </h3>
                <p className="font-sans text-[14px] text-[#52525b]">
                  {RESUME_DATA.education.institution}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Technical Skills Matrix */}
          <Reveal delay={0.08} className="lg:col-span-6 flex">
            <div className="bg-white rounded-[18px] border border-[#e4e4e7] p-6 sm:p-7 flex flex-col justify-start gap-6 w-full">
              <div className="flex items-center justify-between border-b border-[#e4e4e7] pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#71717a]">
                  <Code2 className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                  Technical Skills
                </span>
                <span className="font-mono text-[11px] text-[#71717a]">
                  Verified from CV
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {RESUME_DATA.skills.map((group) => (
                  <div key={group.category} className="flex flex-col gap-2">
                    <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                      {group.category}
                    </h3>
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

              <div className="bg-[#f4f4f5] rounded-[12px] p-4 flex flex-col gap-2 mt-auto">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#52525b]">
                  Selected CV Projects
                </span>
                <p className="font-sans text-[14px] leading-[1.55] text-[#3f3f46]">
                  Lernivox &middot; WeDonate (ASTO) &middot; Gelana Inventory &amp; Sales &middot;
                  Gelana Stationary &amp; Repair
                </p>
              </div>

              <div className="pt-4 border-t border-[#e4e4e7] flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] text-[#52525b]">
                <span>{RESUME_DATA.email}</span>
                <span>{RESUME_DATA.location}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
