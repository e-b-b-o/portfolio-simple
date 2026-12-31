import * as React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EXPERIENCE_ENTRIES } from '@/data/experience';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';

/**
 * Replaces the reference's testimonials band with Ebisa's verified internship
 * experience at Adama Smart City (ASTO) and B.Sc. Software Engineering education.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#f4f4f5] py-20 md:py-24 xl:py-[120px] px-4 md:px-5 border-t border-[#e4e4e7]/70"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <Reveal>
          <SectionHeader
            eyebrow="Experience"
            headingPrimary="Engineering work"
            headingMuted="in practice."
            description="Practical full-stack product delivery through my Software Engineering internship at Adama Smart City (ASTO) and ongoing academic training at ASTU."
            ctaLabel="View full resume"
            ctaHref="/resume"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {EXPERIENCE_ENTRIES.map((entry, idx) => {
            const isInternship = entry.type === 'Internship';
            return (
              <Reveal
                key={entry.id}
                delay={idx * 0.08}
                className={isInternship ? 'lg:col-span-7 flex' : 'lg:col-span-5 flex'}
              >
                <article className="bg-white rounded-[18px] border border-[#e4e4e7] p-6 sm:p-8 flex flex-col justify-between gap-6 w-full">
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#52525b] bg-[#f4f4f5] border border-[#e4e4e7] rounded-[6px] px-2.5 py-1">
                        {isInternship ? (
                          <Briefcase className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                        ) : (
                          <GraduationCap className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                        )}
                        {entry.type}
                      </span>

                      <span className="font-mono text-[12px] font-medium text-[#71717a]">
                        {entry.period}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-sans text-[22px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#18181b]">
                        {entry.role}
                      </h3>
                      <p className="font-mono text-[13px] font-medium text-[#52525b]">
                        {entry.organization}
                      </p>
                    </div>

                    {entry.projectTitle ? (
                      <div className="bg-[#fafafa] border border-[#e4e4e7] rounded-[12px] px-4 py-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#71717a] block mb-0.5">
                          Primary Deliverable
                        </span>
                        <p className="font-sans text-[15px] font-medium text-[#18181b]">
                          {entry.projectTitle}
                        </p>
                      </div>
                    ) : null}

                    <p className="font-sans text-[15px] leading-[1.6] text-[#3f3f46]">
                      {entry.summary}
                    </p>

                    <ul className="flex flex-col gap-2.5">
                      {entry.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 font-sans text-[14px] leading-[1.55] text-[#52525b]"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mt-2 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#e4e4e7] flex flex-wrap gap-1.5">
                    {entry.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] font-medium text-[#52525b] bg-[#f4f4f5] border border-[#e4e4e7] rounded-[6px] px-2 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
