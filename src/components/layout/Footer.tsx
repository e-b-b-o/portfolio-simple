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
 * Reference-matched dark Footer + CTA section featuring the rotated bottom
 * atmospheric dome radial glow positioned cleanly below all link columns for high contrast.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white pt-24 md:pt-[120px] pb-44 md:pb-56 px-4 md:px-5">
      {/* Rotated atmospheric radial dome rising cleanly along bottom horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-24 md:-bottom-32 h-[420px] md:h-[480px] overflow-hidden"
      >
        <div className="absolute -inset-x-[25%] md:-inset-x-[10%] xl:-inset-x-[0.5%] inset-y-0 rotate-180">
          <div className="hero-aurora-dome absolute inset-0" />
          <div className="hero-aurora-side-tint absolute inset-0" />
        </div>
        <div className="noise-grain absolute inset-0" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col">
        {/* Top Centered CTA */}
        <div className="flex flex-col items-center text-center gap-7 pt-4 pb-20 md:pb-24">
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

        {/* Bottom Identity & Link Columns sitting cleanly above the bright dome core */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pt-6">
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <Link
              href="/"
              className="ref-display-h1 text-[42px] md:text-[56px] text-white hover:opacity-90 transition-opacity"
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
                      className="font-mono text-[13px] font-semibold uppercase tracking-[0.03em] text-white/95 hover:text-white transition-colors"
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
                      className="font-mono text-[13px] font-semibold uppercase tracking-[0.03em] text-white/95 hover:text-white transition-colors"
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
                    className="font-mono text-[13px] font-semibold uppercase tracking-[0.02em] text-white/95 hover:text-white transition-colors sm:whitespace-nowrap"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[13px] font-semibold uppercase tracking-[0.03em] text-white/95 hover:text-white transition-colors"
                  >
                    GITHUB
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[13px] font-semibold uppercase tracking-[0.03em] text-white/95 hover:text-white transition-colors"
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
