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
 * Generates an SVG even-odd overlay path matching the card's 1.62:1 landscape aspect:
 * - Outer square extends across [-2500, 2700] so even at initial scale (0.04)
 *   the solid white veil covers 100% of the card frame cleanly.
 * - Inner horizontal wavy contour centered at (81, 50) mirrors the reference's
 *   organic multi-lobe bloom as it opens outward via GPU scale + rotation.
 */
function buildDonutBlobPath(): string {
  const outer = 'M -2500 -2500 H 2700 V 2700 H -2500 Z';
  const cx = 81;
  const cy = 50;
  const count = 8;
  const wobbleX = [1.14, 0.88, 0.96, 0.86, 1.16, 0.9, 0.98, 0.86];
  const wobbleY = [0.88, 1.12, 0.82, 1.14, 0.9, 1.1, 0.84, 1.12];
  const rxBase = 52;
  const ryBase = 34;
  const pts: Array<{ x: number; y: number; tx: number; ty: number }> = [];

  for (let i = 0; i < count; i += 1) {
    // Wind counter-clockwise inside evenodd outer rect
    const theta = -(i / count) * Math.PI * 2;
    const rx = rxBase * (wobbleX[i] ?? 1);
    const ry = ryBase * (wobbleY[i] ?? 1);
    pts.push({
      x: cx + Math.cos(theta) * rx,
      y: cy + Math.sin(theta) * ry,
      tx: Math.sin(theta) * rx * 0.275,
      ty: -Math.cos(theta) * ry * 0.275,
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
 * - Waits until ~28% of the card enters the viewport before blooming cleanly from center
 * - Traces a landscape organic wavy contour across ~1.05s with subtle inner image settling
 * - Resets only when scrolled completely off-screen so re-scrolling replays like the reference
 */
export function BlobImageReveal({ children, className, delay = 0 }: BlobImageRevealProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);
  const [veilCleared, setVeilCleared] = React.useState(false);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.18) {
            setInView(true);
          } else if (!entry.isIntersecting && entry.intersectionRatio === 0) {
            setInView(false);
            setVeilCleared(false);
          }
        }
      },
      { threshold: [0, 0.18] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-white ${className ?? ''}`}
    >
      <motion.div
        initial={{ scale: 1.07 }}
        animate={inView ? { scale: 1 } : { scale: 1.07 }}
        transition={{
          duration: inView ? 0.78 : 0.01,
          delay: inView ? delay : 0,
          ease: IMAGE_HOVER_EASE,
        }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>

      {!veilCleared ? (
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.04, rotate: -10 }}
          animate={
            inView
              ? { scale: [0.04, 0.48, 1.08, 2.85], rotate: [-10, 4, -2, 0] }
              : { scale: 0.04, rotate: -10 }
          }
          transition={
            inView
              ? {
                  duration: 0.72,
                  times: [0, 0.32, 0.66, 1],
                  delay,
                  ease: IMAGE_HOVER_EASE,
                }
              : { duration: 0.01 }
          }
          onAnimationComplete={() => {
            if (inView) setVeilCleared(true);
          }}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center origin-center will-change-transform"
        >
          <svg
            viewBox="0 0 162 100"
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
