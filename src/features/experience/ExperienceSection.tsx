import * as React from 'react';
import { EXPERIENCE_ENTRIES } from '@/data/experience';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';

/**
 * Editorial Experience timeline presenting verified ASTO internship
 * and ASTU B.Sc. Software Engineering background without card/pill clutter.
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
            description="Practical product engineering through my internship at Adama Smart City (ASTO) and B.Sc. training at ASTU."
            ctaLabel="View full resume"
            ctaHref="/resume"
          />
        </Reveal>

        <div className="divide-y divide-[#e4e4e7] border-y border-[#e4e4e7]">
          {EXPERIENCE_ENTRIES.map((entry, idx) => (
            <Reveal key={entry.id} delay={idx * 0.08}>
              <article className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
                {/* Left Metadata Column */}
                <div className="lg:col-span-4 flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2563eb]">
                    {entry.type} &middot; {entry.period}
                  </span>
                  <h3 className="font-sans text-[18px] font-medium text-[#18181b]">
                    {entry.organization}
                  </h3>
                  <p className="font-mono text-[12px] leading-[1.6] text-[#52525b] pt-1">
                    {entry.stack.join(' · ')}
                  </p>
                </div>

                {/* Right Role & Responsibilities Column */}
                <div className="lg:col-span-8 flex flex-col gap-3">
                  <h4 className="ref-service-title text-[22px] sm:text-[26px] text-[#18181b]">
                    {entry.role}
                  </h4>

                  {entry.projectTitle ? (
                    <p className="font-mono text-[12px] font-medium text-[#3f3f46]">
                      Deliverable: {entry.projectTitle}
                    </p>
                  ) : null}

                  <p className="font-sans text-[15px] leading-[1.6] text-[#3f3f46] max-w-[660px]">
                    {entry.summary}
                  </p>

                  <ul className="flex flex-col gap-2 pt-1 max-w-[660px]">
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
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
