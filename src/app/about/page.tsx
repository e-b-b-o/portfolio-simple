import type { Metadata } from 'next';
import Image from 'next/image';
import { Github, Linkedin, Mail } from 'lucide-react';
import { EXPERIENCE_ENTRIES } from '@/data/experience';
import { RESUME_DATA } from '@/data/resume';
import { SITE_CONFIG, WORKING_PRINCIPLES } from '@/data/site';
import { Reveal } from '@/components/animations/Reveal';
import { PageSplitHeader } from '@/components/layout/PageSplitHeader';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Ebisa Getachew — Software Engineering student at ASTU, former intern at Adama Smart City (ASTO), and Full-Stack Developer.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#f4f4f5] pt-28 min-[810px]:pt-[160px] pb-20 min-[810px]:pb-[120px] px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12 min-[810px]:gap-[72px]">
        <PageSplitHeader primary="About" muted="Me." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Bio Column matching reference /about */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-5 max-w-[380px]">
            <div className="relative w-20 h-20 rounded-[12px] overflow-hidden bg-white border border-[#e4e4e7]/80">
              <Image
                src="/images/ebisa-avatar.webp"
                alt="Portrait of Ebisa Getachew"
                width={80}
                height={80}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            <h2 className="ref-service-title text-[24px] sm:text-[26px] text-[#18181b]">
              Hi, I&apos;m {SITE_CONFIG.shortName}.{' '}
              <span className="text-[#71717a]">
                I build full-stack &amp; AI-powered web applications.
              </span>
            </h2>

            <div className="flex items-center gap-2">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-12 h-12 rounded-[12px] bg-white hover:bg-[#fafafa] flex items-center justify-center text-[#18181b] active:scale-[0.95] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181b]"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-[12px] bg-white hover:bg-[#fafafa] flex items-center justify-center text-[#18181b] active:scale-[0.95] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181b]"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email"
                className="w-12 h-12 rounded-[12px] bg-white hover:bg-[#fafafa] flex items-center justify-center text-[#18181b] active:scale-[0.95] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181b]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>

          {/* Right Narrative, Principles, Experience & Stack */}
          <div className="lg:col-span-7 flex flex-col gap-16">
            <section className="flex flex-col gap-5">
              <h2 className="ref-service-title text-[26px] text-[#18181b]">My background</h2>
              <div className="flex flex-col gap-4 font-mono text-[13px] leading-[1.75] uppercase tracking-[0.02em] text-[#52525b]">
                <p>
                  I am a Software Engineering student at Adama Science and Technology University
                  (ASTU) and a Full-Stack Developer focused on building practical, production-ready
                  web applications.
                </p>
                <p>
                  My work spans responsive frontend architecture with Next.js, React, and Tailwind
                  CSS alongside backend APIs, relational PostgreSQL data modeling, and AI-enabled
                  retrieval workflows using NestJS, Express.js, Prisma, Drizzle ORM, Redis, BullMQ,
                  and pgvector.
                </p>
                <p>
                  During my two-month Software Engineering internship at Adama Smart City (ASTO), I
                  built WeDonate—a multilingual community-support platform connecting donors,
                  organizations, local administrators, and residents with role-based workflows,
                  Chapa payment tracking, and a Gemini-powered RAG assistant.
                </p>
              </div>
            </section>

            <section className="flex flex-col gap-5">
              <h2 className="ref-service-title text-[26px] text-[#18181b]">How I work</h2>
              <div className="divide-y divide-[#e4e4e7] border-y border-[#e4e4e7]">
                {WORKING_PRINCIPLES.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.05}>
                    <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                      <div className="sm:col-span-5 flex items-baseline gap-3">
                        <span className="font-mono text-[11px] font-semibold text-[#2563eb] shrink-0">
                          0{idx + 1}
                        </span>
                        <h3 className="font-sans text-[17px] font-medium text-[#18181b]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="sm:col-span-7 font-sans text-[14px] leading-[1.6] text-[#52525b]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {/* Experience & Education matching reference Experience rows */}
            <section className="flex flex-col gap-4">
              <h2 className="ref-service-title text-[26px] text-[#18181b]">
                Experience &amp; Education
              </h2>
              <div className="divide-y divide-[#e4e4e7] border-y border-[#e4e4e7]">
                {EXPERIENCE_ENTRIES.map((entry) => (
                  <div
                    key={entry.id}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-5 font-sans text-[16px] font-medium text-[#18181b]">
                      {entry.role}
                    </div>
                    <div className="sm:col-span-5 font-sans text-[14px] text-[#52525b]">
                      {entry.organization}
                    </div>
                    <div className="sm:col-span-2 sm:text-right font-mono text-[12px] text-[#52525b]">
                      {entry.period}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Tools & Stack in clean hairline rows without pill box clutter */}
            <section className="flex flex-col gap-4">
              <h2 className="ref-service-title text-[26px] text-[#18181b]">
                Technologies I work with
              </h2>
              <div className="divide-y divide-[#e4e4e7] border-y border-[#e4e4e7]">
                {RESUME_DATA.skills.map((group) => (
                  <div
                    key={group.category}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                  >
                    <h3 className="sm:col-span-4 font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#52525b]">
                      {group.category}
                    </h3>
                    <p className="sm:col-span-8 font-sans text-[14px] leading-[1.6] text-[#18181b]">
                      {group.items.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
