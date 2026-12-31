'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import type { ServiceOffering } from '@/types/portfolio';
import { ActionButton } from '@/components/ui/ActionButton';
import { ServiceVisual } from '@/features/services/ServiceVisual';
import { cn } from '@/lib/utils';

const STICKY_CLASSES = [
  'sticky top-[72px] min-[810px]:top-[112px]',
  'sticky top-[84px] min-[810px]:top-[128px]',
  'sticky top-[96px] min-[810px]:top-[144px]',
];

interface StickyServiceCardProps {
  service: ServiceOffering;
  index: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Reproduces the reference Services card stacking interaction on both desktop and mobile:
 * - Sticky top offsets stagger by 16px on desktop (112/128/144) and 12px on mobile (76/88/100)
 * - Card 1 scales to 0.92 and dims to 0.6 opacity as later cards stack above it
 * - Card 2 scales to 0.95 as Card 3 stacks above it
 */
export function StickyServiceCard({ service, index, containerRef }: StickyServiceCardProps) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const targetScale = index === 0 ? 0.92 : index === 1 ? 0.95 : 1;
  const targetOpacity = index === 0 ? 0.6 : 1;
  const startRange = index === 0 ? 0.15 : 0.45;
  const endRange = index === 0 ? 0.78 : 0.95;

  const scale = useTransform(scrollYProgress, [startRange, endRange], [1, targetScale]);
  const opacity = useTransform(scrollYProgress, [startRange, endRange], [1, targetOpacity]);

  return (
    <motion.article
      data-service-card-idx={index}
      style={
        prefersReduced || index === 2
          ? { transformOrigin: 'top center' }
          : { scale, opacity, transformOrigin: 'top center' }
      }
      className={cn(
        'bg-white rounded-[18px] p-4 sm:p-6 md:p-7 border border-[#e4e4e7]/80 shadow-sticky-card grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-14 items-center will-change-transform',
        STICKY_CLASSES[index] ?? STICKY_CLASSES[2]
      )}
    >
      {/* Left Column */}
      <div className="lg:col-span-6 flex flex-col items-start gap-3 sm:gap-5">
        <span className="inline-flex items-center font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#52525b] border border-[#e4e4e7] bg-[#fafafa] rounded-[6px] px-2.5 py-1">
          {service.badge}
        </span>

        <h3 className="ref-service-title text-[20px] sm:text-[26px] md:text-[28px] text-[#18181b]">
          {service.title}
        </h3>

        <p className="font-sans text-[14px] sm:text-[15px] leading-[1.5] sm:leading-[1.55] text-[#52525b]">
          {service.description}
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 sm:gap-y-2 w-full">
          {service.capabilities.map((cap) => (
            <li
              key={cap}
              className="flex items-start gap-2 font-sans text-[13px] sm:text-[14px] text-[#3f3f46]"
            >
              <Check className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{cap}</span>
            </li>
          ))}
        </ul>

        {/* Scope-Based Pricing & CTA (No Fixed Prices) */}
        <div className="w-full pt-2.5 sm:pt-4 mt-0.5 sm:mt-1 border-t border-[#e4e4e7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-mono text-[15px] sm:text-[16px] font-medium tracking-[-0.03em] text-[#18181b]">
              {service.pricingNote}
            </span>
            <span className="font-sans text-[13px] text-[#52525b]">
              Scoped by {service.pricingFactors.join(', ').toLowerCase()}
            </span>
          </div>

          <ActionButton
            href={service.ctaHref}
            variant="dark"
            size="md"
            className="shrink-0"
            trailingIcon={<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />}
          >
            {service.ctaLabel}
          </ActionButton>
        </div>
      </div>

      {/* Right Column Visual Showcase */}
      <div className="lg:col-span-6 w-full h-full">
        <ServiceVisual type={service.visualType} />
      </div>
    </motion.article>
  );
}
