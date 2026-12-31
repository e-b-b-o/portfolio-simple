import type { Metadata } from 'next';
import Image from 'next/image';
import { Github, Linkedin, Mail } from 'lucide-react';
import { EXPERIENCE_ENTRIES } from '@/data/experience';
import { RESUME_DATA } from '@/data/resume';
import { SITE_CONFIG, WORKING_PRINCIPLES } from '@/data/site';
import { Reveal } from '@/components/animations/Reveal';
import { BlobImageReveal } from '@/components/animations/BlobImageReveal';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Ebisa Getachew — Software Engineering student at ASTU, former intern at Adama Smart City (ASTO), and Full-Stack Developer.',
};

export default function AboutPage() {
  return (
    <div className="bg-white pt-28 md:pt-36 pb-24 px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
        <Reveal>
          <h1 className="ref-display-h1 text-[40px] sm:text-[48px] md:text-[56px] text-[#18181b]">
            About <span className="text-[#71717a]">me.</span>
          </h1>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Bio Column matching reference /about */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-5">
            <div className="relative w-20 h-20 rounded-[12px] overflow-hidden bg-[#f4f4f5] border border-[#e4e4e7]">
              <BlobImageReveal className="w-full h-full">
                <Image
                  src="/images/ebisa-avatar.webp"
                  alt="Portrait of Ebisa Getachew"
                  width={80}
                  height={80}
                  priority
                  className="w-full h-full object-cover"
                />
              </BlobImageReveal>
            </div>

            <Reveal delay={0.05}>
              <h2 className="ref-service-title text-[24px] sm:text-[26px] text-[#18181b]">
                Hi, I&apos;m {SITE_CONFIG.shortName}.{' '}
                <span className="text-[#71717a]">
                  I build full-stack &amp; AI-powered web applications.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-[8px] bg-[#f4f4f5] border border-[#e4e4e7] flex items-center justify-center text-[#18181b] hover:bg-[#e4e4e7] active:scale-[0.95] transition-all"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-[8px] bg-[#f4f4f5] border border-[#e4e4e7] flex items-center justify-center text-[#18181b] hover:bg-[#e4e4e7] active:scale-[0.95] transition-all"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-[8px] bg-[#f4f4f5] border border-[#e4e4e7] flex items-center justify-center text-[#18181b] hover:bg-[#e4e4e7] active:scale-[0.95] transition-all"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </aside>

          {/* Right Narrative, Principles, Experience & Stack */}
          <div className="lg:col-span-8 flex flex-col gap-14">
            <Reveal>
              <section className="flex flex-col gap-4">
                <h2 className="ref-service-title text-[26px] text-[#18181b]">My background</h2>
                <div className="flex flex-col gap-4 font-mono text-[13px] leading-[1.75] uppercase tracking-[0.02em] text-[#3f3f46]">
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
            </Reveal>

            <Reveal delay={0.04}>
              <section className="flex flex-col gap-4">
                <h2 className="ref-service-title text-[26px] text-[#18181b]">How I work</h2>
                <div className="flex flex-col gap-3">
                  {WORKING_PRINCIPLES.map((item) => (
                    <div
                      key={item.title}
                      className="bg-[#f4f4f5] rounded-[14px] p-5 sm:p-6 flex flex-col gap-1.5"
                    >
                      <h3 className="font-sans text-[17px] font-medium text-[#18181b]">
                        {item.title}
                      </h3>
                      <p className="font-sans text-[14px] leading-[1.55] text-[#52525b]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* Experience & Education matching reference frame_029 */}
            <Reveal delay={0.06}>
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
            </Reveal>

            {/* Tools & Stack */}
            <Reveal delay={0.08}>
              <section className="flex flex-col gap-4">
                <h2 className="ref-service-title text-[26px] text-[#18181b]">
                  Technologies I work with
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {RESUME_DATA.skills.map((group) => (
                    <div
                      key={group.category}
                      className="bg-[#f4f4f5] rounded-[14px] p-5 flex flex-col gap-2.5"
                    >
                      <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#52525b]">
                        {group.category}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="font-mono text-[12px] font-medium text-[#18181b] bg-white border border-[#e4e4e7] rounded-[6px] px-2.5 py-1"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
