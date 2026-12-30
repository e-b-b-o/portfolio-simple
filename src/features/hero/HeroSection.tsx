import * as React from 'react';
import { Mail, Zap } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { ActionButton } from '@/components/ui/ActionButton';

/**
 * Full-viewport dark atmospheric hero faithfully matching the reference composition:
 * Top radial blue-white dome glow, inline micro-grain, giant centered display name
 * with vertical fade, monospace positioning statement, and side-by-side CTAs.
 * Uses pure CSS transform entrance so LCP paints immediately with zero hydration delay.
 */
export function HeroSection() {
  return (
    <header className="relative flex flex-col items-center justify-between min-h-[680px] h-[100svh] max-h-[960px] w-full overflow-hidden bg-black text-white pt-28 pb-16 sm:pt-36 sm:pb-24 md:pt-40 md:pb-[110px] px-4">
      {/* Top Atmospheric Radial Dome */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-aurora-dome absolute top-0 -left-[25%] md:-left-[10%] xl:-left-[0.5%] w-[150%] md:w-[120%] xl:w-[101%] h-[101%]" />
        <div className="hero-aurora-side-tint absolute inset-0" />
        <div className="noise-grain absolute inset-0" />
      </div>

      {/* Giant Centered Display Name */}
      <div className="animate-hero-rise relative z-10 flex flex-col items-center justify-center w-full max-w-[1100px] mt-16 sm:mt-14 md:mt-6">
        <h1 className="font-sans font-medium text-[clamp(86px,19vw,258px)] leading-[1.02] tracking-[-0.06em] text-center hero-title-fade drop-shadow-[0_12px_36px_rgba(0,64,112,0.28)] select-none px-2">
          {SITE_CONFIG.shortName}
          <span className="sr-only">
            {' '}
            Getachew — Full-Stack Developer &amp; Software Engineering Student
          </span>
        </h1>
      </div>

      {/* Positioning Tagline & Dual CTAs */}
      <div className="animate-hero-rise-delayed relative z-10 flex flex-col items-center text-center gap-6 max-w-[540px]">
        <p className="font-mono text-[15px] sm:text-[18px] md:text-[20px] font-medium leading-[1.45] tracking-[-0.02em] text-white/95">
          Full-stack developer building modern, AI-powered web applications
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <ActionButton
            href="/contact"
            variant="light"
            size="md"
            icon={<Mail className="w-3.5 h-3.5 text-[#18181b]" aria-hidden="true" />}
          >
            Get in touch
          </ActionButton>
          <ActionButton
            href="/#projects"
            variant="ghost-dark"
            size="md"
            icon={<Zap className="w-3.5 h-3.5 text-white" aria-hidden="true" />}
          >
            See my work
          </ActionButton>
        </div>
      </div>
    </header>
  );
}
