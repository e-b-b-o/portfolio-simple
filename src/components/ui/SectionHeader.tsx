import * as React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ActionButton } from '@/components/ui/ActionButton';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  eyebrow: string;
  headingPrimary: string;
  headingMuted: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaIcon?: React.ReactNode;
  className?: string;
}

/**
 * Reference-matched editorial section header:
 * Left: blue dot + uppercase monospace eyebrow and two-tone JetBrains Mono H2.
 * Right: concise General Sans summary + optional rolling action button.
 */
export function SectionHeader({
  eyebrow,
  headingPrimary,
  headingMuted,
  description,
  ctaLabel,
  ctaHref,
  ctaIcon,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-10 w-full',
        className
      )}
    >
      <div className="flex flex-col items-start gap-3 max-w-[540px]">
        <div className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#2563eb] shrink-0"
          />
          <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#52525b]">
            {eyebrow}
          </span>
        </div>
        <h2 className="ref-section-title text-[30px] sm:text-[34px] md:text-[40px] text-[#18181b]">
          <span>{headingPrimary} </span>
          <span className="text-[#71717a]">{headingMuted}</span>
        </h2>
      </div>

      <div className="flex flex-col items-start gap-4 max-w-[380px]">
        <p className="font-sans text-[15px] leading-[1.55] text-[#52525b]">{description}</p>
        {ctaLabel && ctaHref ? (
          <ActionButton
            href={ctaHref}
            variant="secondary"
            size="md"
            icon={ctaIcon}
            trailingIcon={!ctaIcon ? <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" /> : undefined}
          >
            {ctaLabel}
          </ActionButton>
        ) : null}
      </div>
    </div>
  );
}
