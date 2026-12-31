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
 * Generates an SVG even-odd overlay path:
 * - Outer square extends across [-2500, 2600] so even at initial scale (0.16)
 *   the solid white veil covers 100% of the card frame edges cleanly.
 * - Inner 8-lobe organic wavy contour centered at (50, 50) acts as the cutout
 *   that expands smoothly via GPU transform (scale + slight rotation) on viewport enter.
 */
function buildDonutBlobPath(): string {
  const outer = 'M -2500 -2500 H 2600 V 2600 H -2500 Z';
  const cx = 50;
  const cy = 50;
  const count = 8;
  const wobble = [0.88, 1.12, 0.92, 1.14, 0.86, 1.1, 0.94, 1.08];
  const baseRadius = 42;
  const pts: Array<{ x: number; y: number; tx: number; ty: number }> = [];

  for (let i = 0; i < count; i += 1) {
    // Wind counter-clockwise inside evenodd outer rect
    const theta = -(i / count) * Math.PI * 2;
    const r = baseRadius * (wobble[i] ?? 1);
    pts.push({
      x: cx + Math.cos(theta) * r,
      y: cy + Math.sin(theta) * r,
      tx: Math.sin(theta) * r * 0.265,
      ty: -Math.cos(theta) * r * 0.265,
    });
  }

  let hole = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < count; i += 1) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % count];
    const cp1x = p0.x + p0.tx;
    const cp1y = p0.y + p0.ty;
    const cp2x = p1.x - p1.tx;
    const cp2y = p1.y - p1.ty;
    hole += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)} ${cp2x.toFixed(2)} ${cp2y.toFixed(2)} ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }
  return `${outer} ${hole} Z`;
}

const DONUT_BLOB_PATH = buildDonutBlobPath();

/**
 * GPU-composited reproduction of the reference's organic Blob Image Reveal:
 * Expands a wavy center cutout through a white veil using CSS scale + rotation
 * (100% immune to Chromium SVG clipPath repaint stalls), then cleanly unmounts the veil.
 */
export function BlobImageReveal({ children, className, delay = 0 }: BlobImageRevealProps) {
  const prefersReduced = useReducedMotion();
  const [revealed, setRevealed] = React.useState(false);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-white ${className ?? ''}`}>
      <motion.div
        initial={{ scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.9, delay, ease: IMAGE_HOVER_EASE }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>

      {!revealed ? (
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.16, rotate: -12 }}
          whileInView={{ scale: [0.16, 1.05, 3.1], rotate: [-12, 8, 0] }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{
            duration: 0.9,
            times: [0, 0.45, 1],
            delay,
            ease: IMAGE_HOVER_EASE,
          }}
          onAnimationComplete={() => setRevealed(true)}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center origin-center will-change-transform"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full overflow-visible"
          >
            <path d={DONUT_BLOB_PATH} fill="#ffffff" fillRule="evenodd" />
          </svg>
        </motion.div>
      ) : null}
    </div>
  );
}
