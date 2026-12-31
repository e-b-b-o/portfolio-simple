'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { REF_SPRING, REF_VIEWPORT } from '@/lib/motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Scroll-triggered entrance matching the Framer reference:
 * opacity 0 -> 1, y 32 -> 0 with spring(duration: 1.2, bounce: 0).
 */
export function Reveal({ children, delay = 0, y = 32, className }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...REF_VIEWPORT, amount: 0.06 }}
      transition={{ ...REF_SPRING, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
