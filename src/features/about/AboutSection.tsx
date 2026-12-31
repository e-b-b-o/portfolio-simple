import * as React from 'react';
import Image from 'next/image';
import { Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG, WORKING_PRINCIPLES } from '@/data/site';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';

/**
 * Editorial About section matching the reference's two-column bio + principle cards.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white py-20 md:py-24 xl:py-[120px] px-4 md:px-5"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <Reveal>
          <SectionHeader
            eyebrow="About"
            headingPrimary="About"
            headingMuted="me."
            description="Software Engineering student and Full-Stack Developer focused on building reliable, AI-powered web applications from frontend interfaces to relational data models."
            ctaLabel="More about me"
            ctaHref="/about"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Identity Card */}
          <Reveal className="lg:col-span-5 bg-[#f4f4f5] rounded-[18px] p-6 sm:p-7 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-[12px] overflow-hidden bg-[#e4e4e7] shrink-0 border border-[#d4d4d8]">
                <Image
                  src="/images/ebisa-avatar.webp"
                  alt="Portrait of Ebisa Getachew"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-sans text-[20px] font-medium text-[#18181b]">
                  {SITE_CONFIG.name}
                </h3>
                <p className="font-mono text-[12px] text-[#52525b]">
                  Full-Stack Developer &middot; {SITE_CONFIG.location}
                </p>
              </div>
            </div>

            <p className="font-sans text-[15px] leading-[1.6] text-[#3f3f46]">
              I build web applications across Next.js, React, TypeScript, NestJS, Express.js, and
              PostgreSQL—pairing clean responsive interfaces with relational data modeling and
              source-grounded AI retrieval using pgvector.
            </p>

            <p className="font-mono text-[12px] leading-[1.65] uppercase tracking-[0.02em] text-[#52525b]">
              Studying B.Sc. Software Engineering at Adama Science and Technology University (ASTU)
              and completed a two-month Software Engineering internship at Adama Smart City (ASTO).
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ebisa Getachew on GitHub"
                className="w-10 h-10 rounded-[8px] bg-white border border-[#e4e4e7] flex items-center justify-center text-[#18181b] hover:bg-[#e4e4e7] active:scale-[0.95] transition-all duration-200"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ebisa Getachew on LinkedIn"
                className="w-10 h-10 rounded-[8px] bg-white border border-[#e4e4e7] flex items-center justify-center text-[#18181b] hover:bg-[#e4e4e7] active:scale-[0.95] transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label={`Email ${SITE_CONFIG.name}`}
                className="w-10 h-10 rounded-[8px] bg-white border border-[#e4e4e7] flex items-center justify-center text-[#18181b] hover:bg-[#e4e4e7] active:scale-[0.95] transition-all duration-200"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Right Working Principles Grid matching reference Working With Me cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORKING_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 2) * 0.08}>
                <div className="h-full bg-[#f4f4f5] rounded-[16px] p-5 sm:p-6 flex flex-col gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#52525b]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-sans text-[17px] font-medium text-[#18181b]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.55] text-[#52525b]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
