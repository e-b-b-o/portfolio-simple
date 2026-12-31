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

  const nameY = useTransform(smoothProgress, [0, 1], [0, 148]);
  const nameRotateX = useTransform(smoothProgress, [0, 0.85], [0, -82]);
  const nameScale = useTransform(smoothProgress, [0, 1], [1, 1.16]);
  const nameOpacity = useTransform(smoothProgress, [0, 0.72, 1], [1, 0, 0]);

  // Snap hero parallax cleanly to resting pose if viewport is resized back to top
  React.useEffect(() => {
    const syncAtRest = () => {
      if (window.scrollY <= 2) {
        smoothProgress.jump(0);
      }
    };
    window.addEventListener('resize', syncAtRest, { passive: true });
    return () => window.removeEventListener('resize', syncAtRest);
  }, [smoothProgress]);

  return (
    <header
      ref={heroRef}
      className="relative flex flex-col items-center justify-start min-h-[100svh] w-full overflow-hidden bg-black text-white pt-[clamp(110px,24.5svh,245px)] min-[810px]:pt-[clamp(96px,18svh,196px)] pb-[clamp(56px,10svh,110px)] px-4 md:px-5"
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
          <h1 className="font-sans font-medium text-[clamp(86px,29vw,166px)] min-[810px]:text-[clamp(150px,20.5vw,388px)] leading-[1.0] tracking-[-0.045em] text-center select-none whitespace-nowrap">
            <span className="hero-title-fade inline-block">
              {SITE_CONFIG.shortName}
            </span>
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
        className="relative z-10 mt-[clamp(44px,14.5svh,136px)] min-[810px]:mt-[clamp(48px,10.8svh,118px)] flex flex-col items-center text-center gap-6 sm:gap-7 w-full max-w-[356px] min-[810px]:max-w-[560px]"
      >
        <p className="font-mono text-[20px] min-[810px]:text-[28px] font-medium leading-[1.3] tracking-[-0.06em] text-white">
          Full-stack developer building modern, AI-powered web applications
        </p>

        <div className="flex flex-nowrap items-center justify-center gap-2.5 min-[360px]:gap-4">
          <ActionButton
            href="/contact"
            variant="light"
            size="md"
            className="min-w-0 min-[360px]:min-w-[146px] min-[810px]:min-w-[148px] h-9 min-[810px]:h-[38px] px-3 min-[360px]:px-4 text-[13px] min-[360px]:text-[14px]"
            icon={<Mail className="w-3.5 h-3.5 text-[#18181b]" aria-hidden="true" />}
          >
            Get in touch
          </ActionButton>
          <ActionButton
            href="/#projects"
            variant="ghost-dark"
            size="md"
            className="min-w-0 min-[360px]:min-w-[146px] min-[810px]:min-w-[148px] h-9 min-[810px]:h-[38px] px-3 min-[360px]:px-4 text-[13px] min-[360px]:text-[14px]"
            icon={<Zap className="w-3.5 h-3.5 text-white" aria-hidden="true" />}
          >
            See my work
          </ActionButton>
        </div>
      </motion.div>
    </header>
  );
}
