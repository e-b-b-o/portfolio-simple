'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { Mail, Zap } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { HERO_PARALLAX_SPRING, REF_SPRING } from '@/lib/motion';
import { ActionButton } from '@/components/ui/ActionButton';

/**
 * Reference-faithful dark atmospheric Hero:
 * - Matches exact desktop (900px) & mobile (844px) spacing where the tagline + buttons sit
 *   centered below the name rather than pushed to the bottom edge.
 * - Entrance reproduces Framer's spring (y: 32 -> 0, perspective: 1200, duration: 1.2, delay: 0/0.2).
 * - Scroll-linked Name animation reproduces reference parallax (speed 70% -> +30% downward offset),
 *   3D backward tilt (rotateX: 0 -> -90deg), scale (1 -> 1.2), and opacity (1 -> 0.4), reversing smoothly
 *   on upward scroll across both desktop and mobile.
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
      className="relative flex flex-col items-center justify-start min-h-[680px] h-[100svh] max-h-[960px] w-full overflow-hidden bg-black text-white pt-[168px] sm:pt-[150px] md:pt-[124px] pb-20 md:pb-[120px] px-4 md:px-5"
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
        className="relative z-10 flex flex-col items-center justify-center w-full max-w-[960px] will-change-transform"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.14, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={REF_SPRING}
        >
          <h1 className="font-sans font-medium text-[clamp(96px,27.5vw,262px)] leading-[1.04] tracking-[-0.06em] text-center hero-title-fade select-none px-2">
            {SITE_CONFIG.shortName}
            <span className="sr-only">
              {' '}
              Getachew — Full-Stack Developer &amp; Software Engineering Student
            </span>
          </h1>
        </motion.div>
      </motion.div>

      {/* Positioning Tagline & Dual CTAs positioned cleanly at reference desktop/mobile y-offsets */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0.14, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...REF_SPRING, delay: 0.2 }}
        className="relative z-10 mt-[108px] sm:mt-[126px] md:mt-[154px] flex flex-col items-center text-center gap-6 max-w-[460px]"
      >
        <p className="font-mono text-[16px] sm:text-[18px] md:text-[20px] font-medium leading-[1.45] tracking-[-0.02em] text-white/95">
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
      </motion.div>
    </header>
  );
}
