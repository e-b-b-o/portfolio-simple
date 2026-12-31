import type { Metadata } from 'next';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { ContactForm } from '@/features/contact/ContactForm';
import { FaqSection } from '@/features/faq/FaqSection';
import { Reveal } from '@/components/animations/Reveal';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Ebisa Getachew for full-stack web development, AI/RAG integration, or engineering opportunities.',
};

const NEXT_STEPS = [
  { num: '01', text: 'Share your requirements, project goals, or role details' },
  { num: '02', text: 'We review complexity, features, and technical scope together' },
  { num: '03', text: 'You receive a clear plan and scope-based estimate' },
] as const;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      <div className="bg-white pt-28 md:pt-36 pb-16 px-4 md:px-5">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
          <Reveal>
            <h1 className="ref-display-h1 text-[40px] sm:text-[48px] md:text-[56px] text-[#18181b]">
              Let&apos;s <span className="text-[#71717a]">talk.</span>
            </h1>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Info Column matching reference /contact */}
            <Reveal className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <h2 className="font-sans text-[22px] font-medium text-[#18181b]">Hello</h2>
                <p className="font-mono text-[12px] leading-[1.7] uppercase tracking-[0.03em] text-[#52525b]">
                  Tell me about your application, technical goals, or engineering role. I am open
                  to discussing full-stack projects, AI/RAG workflows, and team opportunities.
                </p>
              </div>

              <div className="flex flex-col gap-3 font-sans text-[15px] text-[#18181b]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 underline underline-offset-4 hover:text-[#2563eb] transition-colors w-fit"
                >
                  <Mail className="w-4 h-4 text-[#52525b]" aria-hidden="true" />
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#2563eb] transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 text-[#52525b]" aria-hidden="true" />
                  {SITE_CONFIG.phone}
                </a>
                <span className="inline-flex items-center gap-2.5 text-[#52525b]">
                  <MapPin className="w-4 h-4 text-[#52525b]" aria-hidden="true" />
                  {SITE_CONFIG.location}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase px-3.5 py-2 rounded-[8px] bg-[#f4f4f5] border border-[#e4e4e7] text-[#18181b] hover:bg-[#e4e4e7] active:scale-[0.96] transition-all"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase px-3.5 py-2 rounded-[8px] bg-[#f4f4f5] border border-[#e4e4e7] text-[#18181b] hover:bg-[#e4e4e7] active:scale-[0.96] transition-all"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#52525b]">
                  What happens next
                </span>
                <div className="flex flex-col gap-2">
                  {NEXT_STEPS.map((step) => (
                    <div
                      key={step.num}
                      className="bg-[#f4f4f5] rounded-[10px] px-4 py-2.5 flex items-center gap-3"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#52525b]">
                        {step.num}
                      </span>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.02em] text-[#18181b]">
                        {step.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right Interactive Contact Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <ContactForm initialService={service} />
            </Reveal>
          </div>
        </div>
      </div>

      <FaqSection />
    </>
  );
}
