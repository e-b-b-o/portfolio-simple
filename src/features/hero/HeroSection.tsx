'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { Mail, Zap } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { HERO_PARALLAX_SPRING, REF_SPRING } from '@/lib/motion';
import { ActionButton } from '@/components/ui/ActionButton';

/**
 * Reference-faithful dark atmospheric Hero:
 * - Fills the full viewport (100svh) across every desktop, tablet, and mobile resolution
 * - Proportionally scales the display name with viewport width (~22.8vw desktop, ~28.5vw mobile)
 *   matching reference dimensions at 320, 390, 768, 1280, 1440, and 1920px
 * - Matches exact reference supporting tagline typography (28px desktop / 20px mobile, -0.06em tracking)
 *   and dual button proportions (140x36px, 14px font-medium, 16px gap)
 * - Reproduces Framer's reversible scroll-linked 3D parallax name transform
 */
export function HeroSection() {
  const heroRef = React.useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, HERO_PARALLAX_SPRING);

  const nameY = useTransform(smoothProgress, [0, 1], [0, 234]);
  const nameRotateX = useTransform(smoothProgress, [0, 1], [0, -90]);
  const nameScale = useTransform(smoothProgress, [0, 1], [1, 1.2]);
  const nameOpacity = useTransform(smoothProgress, [0, 1], [1, 0.3]);

  return (
    <header
      ref={heroRef}
      className="relative flex flex-col items-center justify-between min-h-[640px] h-[100svh] w-full overflow-hidden bg-black text-white pt-[18vh] min-[380px]:pt-[20vh] min-[768px]:pt-[31vh] min-[810px]:pt-[12vh] min-[1440px]:pt-[13.5vh] pb-[32vh] min-[380px]:pb-[36vh] min-[768px]:pb-[28vh] min-[810px]:pb-[24.5vh] min-[1920px]:pb-[26.5vh] px-4 md:px-5"
    >
      {/* Top Atmospheric Radial Dome */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-aurora-dome absolute top-0 -left-[25%] md:-left-[10%] xl:-left-[0.5%] w-[150%] md:w-[120%] xl:w-[101%] h-[101%]" />
        <div className="hero-aurora-side-tint absolute inset-0" />
        <div className="noise-grain absolute inset-0" />
      </div>

      {/* Scroll-Linked Parallax + 3D Tilt Wrapper around Hero Display Name */}
      <motion.div
        data-hero-name-layer="true"
        style={
          prefersReduced
            ? undefined
            : {
                y: nameY,
                rotateX: nameRotateX,
                scale: nameScale,
                opacity: nameOpacity,
                transformPerspective: 1200,
                transformOrigin: '50% 50%',
              }
        }
        className="relative z-10 flex flex-col items-center justify-center w-full will-change-transform"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.14, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={REF_SPRING}
        >
          <h1 className="font-sans font-medium text-[28.5vw] min-[768px]:text-[28vw] min-[1024px]:text-[22.8vw] leading-[1.04] tracking-[-0.06em] text-center hero-title-fade select-none px-2 whitespace-nowrap">
            {SITE_CONFIG.shortName}
            <span className="sr-only">
              {' '}
              Getachew — Full-Stack Developer &amp; Software Engineering Student
            </span>
          </h1>
        </motion.div>
      </motion.div>

      {/* Positioning Tagline & Dual CTAs */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0.14, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...REF_SPRING, delay: 0.2 }}
        className="relative z-10 flex flex-col items-center text-center gap-6 w-full max-w-[344px] min-[810px]:max-w-[560px]"
      >
        <p className="font-mono text-[20px] min-[810px]:text-[28px] font-medium leading-[1.3] tracking-[-0.06em] text-white">
          Full-stack developer building modern, AI-powered web applications
        </p>

        <div className="flex flex-nowrap items-center justify-center gap-2.5 min-[360px]:gap-4">
          <ActionButton
            href="/contact"
            variant="light"
            size="md"
            className="min-w-0 min-[360px]:min-w-[140px] px-3 min-[360px]:px-4 text-[13px] min-[360px]:text-[14px]"
            icon={<Mail className="w-3.5 h-3.5 text-[#18181b]" aria-hidden="true" />}
          >
            Get in touch
          </ActionButton>
          <ActionButton
            href="/#projects"
            variant="ghost-dark"
            size="md"
            className="min-w-0 min-[360px]:min-w-[140px] px-3 min-[360px]:px-4 text-[13px] min-[360px]:text-[14px]"
            icon={<Zap className="w-3.5 h-3.5 text-white" aria-hidden="true" />}
          >
            See my work
          </ActionButton>
        </div>
      </motion.div>
    </header>
  );
}
