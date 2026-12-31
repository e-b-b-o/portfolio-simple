'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { IMAGE_HOVER_EASE } from '@/lib/motion';

/**
 * Subtle route entrance transition so internal subpages match the landing page's
 * fluid motion without disrupting browser Back scroll restoration.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  if (prefersReduced || pathname === '/') {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.85, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: IMAGE_HOVER_EASE }}
    >
      {children}
    </motion.div>
  );
}
