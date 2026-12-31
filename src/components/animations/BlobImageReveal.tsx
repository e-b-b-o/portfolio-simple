'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { IMAGE_HOVER_EASE } from '@/lib/motion';

interface BlobImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * GPU-friendly reproduction of the reference's Blob Image Reveal:
 * Expands from a soft rounded inset/radial shape + slight scale down when
 * entering the viewport, pairing smoothly with parent hover zoom (scale 1.04).
 */
export function BlobImageReveal({ children, className, delay = 0 }: BlobImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        clipPath: 'inset(10% 10% 10% 10% round 28px)',
        scale: 1.06,
        opacity: 0.25,
      }}
      whileInView={{
        clipPath: 'inset(0% 0% 0% 0% round 12px)',
        scale: 1,
        opacity: 1,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.85,
        delay,
        ease: IMAGE_HOVER_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
