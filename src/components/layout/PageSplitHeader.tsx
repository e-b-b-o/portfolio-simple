import * as React from 'react';
import { cn } from '@/lib/utils';

interface PageSplitHeaderProps {
  primary: string;
  muted: string;
  className?: string;
}

/**
 * Matches the reference's signature subpage display header:
 * Inline two-tone heading on mobile/tablet (< 1024px) and aligned across the
 * 5 / 7 desktop grid columns so the muted second word sits flush above the right column.
 */
export function PageSplitHeader({ primary, muted, className }: PageSplitHeaderProps) {
  return (
    <h1
      className={cn(
        'ref-display-h1 text-[40px] sm:text-[48px] md:text-[56px] flex flex-wrap lg:grid lg:grid-cols-12 gap-x-3 lg:gap-16 items-baseline',
        className
      )}
    >
      <span className="lg:col-span-5 text-[#18181b]">{primary}</span>
      <span className="lg:col-span-7 text-[#71717a]">{muted}</span>
    </h1>
  );
}
