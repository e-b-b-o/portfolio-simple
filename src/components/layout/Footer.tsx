import * as React from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { ActionButton } from '@/components/ui/ActionButton';

const SECTION_LINKS = [
  { label: 'PROJECTS', href: '/#projects' },
  { label: 'SERVICES', href: '/#services' },
  { label: 'EXPERIENCE', href: '/#experience' },
  { label: 'RESUME', href: '/#resume' },
  { label: 'FAQ', href: '/#faq' },
];

const PAGE_LINKS = [
  { label: 'ALL PROJECTS', href: '/projects' },
  { label: 'ABOUT', href: '/about' },
  { label: 'RESUME', href: '/resume' },
  { label: 'NOTES', href: '/notes' },
  { label: 'CONTACT', href: '/contact' },
];

/**
 * Reference-matched full-screen dark Footer + CTA section:
 * - Fills a full viewport height (min-h-[100svh]) matching reference Footer+CTA
 * - Full-height rotated radial atmospheric dome rising across the lower horizon
 * - CTA centered in the upper dark region (120px top offset on desktop), followed by
 *   the identity & 3 link columns above the luminous horizon glow
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white min-h-[100svh] flex flex-col pt-20 md:pt-[120px] pb-32 md:pb-12 px-4 md:px-5">
      {/* Full-height rotated atmospheric radial dome matching reference Footer+CTA; positioned slightly lower on <md so mobile link text remains over rich dark cobalt */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -bottom-16 md:-top-[0.5%] -left-[25%] md:-left-[10%] xl:-left-[0.5%] w-[150%] md:w-[120%] xl:w-[101%] h-[78%] md:h-[101%] rotate-180">
          <div className="hero-aurora-dome absolute inset-0" />
          <div className="hero-aurora-side-tint absolute inset-0" />
        </div>
        <div className="noise-grain absolute inset-0" />
      </div>

      <div className="relative z-10 max-w-[1200px] w-full mx-auto flex flex-col gap-12 sm:gap-16 md:gap-[96px]">
        {/* Top Centered CTA */}
        <div className="flex flex-col items-center text-center gap-7">
          <h2 className="ref-display-h1 text-[34px] sm:text-[44px] md:text-[56px] text-white max-w-[590px]">
            Have a project in mind? Let&apos;s talk
          </h2>
          <ActionButton
            href="/contact"
            variant="light"
            size="lg"
            icon={<Mail className="w-4 h-4 text-[#18181b]" aria-hidden="true" />}
          >
            Get in touch
          </ActionButton>
        </div>

        {/* Bottom Identity & Link Columns matching reference hover dim (#ffffff -> #a1a1aa over 200ms) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <Link
              href="/"
              className="ref-display-h1 text-[42px] md:text-[56px] text-white hover:text-[#a1a1aa] active:text-[#a1a1aa] transition-colors duration-200 ease-[cubic-bezier(0.44,0,0.56,1)]"
            >
              {SITE_CONFIG.shortName}
            </Link>
            <p className="font-mono text-[12px] leading-[1.65] uppercase tracking-[0.03em] text-zinc-300 max-w-[340px]">
              Full-stack developer and software engineering student building modern, AI-powered
              web applications.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-zinc-400 pt-1">
              &copy; {new Date().getFullYear()} {SITE_CONFIG.name} &middot; {SITE_CONFIG.location}
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-[1fr_1fr_1.55fr] gap-8">
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-zinc-400">
                Sections
              </p>
              <ul className="flex flex-col gap-2.5">
                {SECTION_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block font-mono text-[13px] font-semibold uppercase tracking-[0.03em] text-white hover:text-[#a1a1aa] active:text-[#a1a1aa] active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.44,0,0.56,1)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-zinc-400">
                Pages
              </p>
              <ul className="flex flex-col gap-2.5">
                {PAGE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block font-mono text-[13px] font-semibold uppercase tracking-[0.03em] text-white hover:text-[#a1a1aa] active:text-[#a1a1aa] active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.44,0,0.56,1)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 flex flex-col gap-3">
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-zinc-400">
                Contact
              </p>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-block font-mono text-[13px] font-semibold uppercase tracking-[0.02em] text-white hover:text-[#a1a1aa] active:text-[#a1a1aa] active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.44,0,0.56,1)] sm:whitespace-nowrap"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-mono text-[13px] font-semibold uppercase tracking-[0.03em] text-white hover:text-[#a1a1aa] active:text-[#a1a1aa] active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.44,0,0.56,1)]"
                  >
                    GITHUB
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-mono text-[13px] font-semibold uppercase tracking-[0.03em] text-white hover:text-[#a1a1aa] active:text-[#a1a1aa] active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.44,0,0.56,1)]"
                  >
                    LINKEDIN
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
