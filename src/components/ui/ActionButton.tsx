'use client';

import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { SCRAMBLE_CHARS } from '@/lib/motion';

type ButtonVariant = 'light' | 'ghost-dark' | 'secondary' | 'dark';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
  download?: string | boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  'aria-label'?: string;
}

interface NativeButtonProps
  extends BaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  href?: undefined;
}

export type ActionButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  light:
    'bg-[#f4f4f5] text-[#18181b] border border-[#e4e4e7] hover:bg-white focus-visible:ring-2 focus-visible:ring-white/70',
  'ghost-dark':
    'bg-black/40 text-white border border-white/25 hover:bg-white/10 hover:border-white/45 focus-visible:ring-2 focus-visible:ring-white/60',
  secondary:
    'bg-[#f4f4f5] text-[#18181b] border border-[#e4e4e7] hover:bg-[#e4e4e7] focus-visible:ring-2 focus-visible:ring-[#18181b]',
  dark: 'bg-[#18181b] text-white border border-[#18181b] hover:bg-[#27272a] focus-visible:ring-2 focus-visible:ring-[#18181b]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-[12px] rounded-[8px] gap-1.5',
  md: 'h-9 px-4 text-[13px] rounded-[8px] gap-1.5',
  lg: 'h-12 px-6 text-[14px] rounded-[12px] gap-2',
};

/**
 * Reference-matched Text Scramble label:
 * An invisible width-sizer prevents layout jitter while hovered glyphs scramble
 * rapidly and resolve cleanly back into the original label.
 */
function ScrambleContent({
  label,
  icon,
  trailingIcon,
  displayText,
}: {
  label: string;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  displayText: string;
}) {
  return (
    <>
      {icon ? (
        <span className="shrink-0 flex items-center transition-transform duration-200 group-hover/btn:scale-105">
          {icon}
        </span>
      ) : null}
      <span className="inline-grid place-items-center whitespace-nowrap">
        <span aria-hidden="true" className="col-start-1 row-start-1 opacity-0 pointer-events-none select-none">
          {label}
        </span>
        <span data-scramble-visible="true" aria-hidden="true" className="col-start-1 row-start-1">
          {displayText}
        </span>
        <span className="sr-only">{label}</span>
      </span>
      {trailingIcon ? (
        <span className="shrink-0 flex items-center transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
          {trailingIcon}
        </span>
      ) : null}
    </>
  );
}

/**
 * Interactive reference-matched button featuring character scramble hover
 * on desktop and tactile scale press feedback on touch & mouse click.
 */
export function ActionButton(props: ActionButtonProps) {
  const label = props.children;
  const [displayText, setDisplayText] = React.useState(label);
  const intervalRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    setDisplayText(label);
  }, [label]);

  const clearScramble = React.useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  React.useEffect(() => clearScramble, [clearScramble]);

  const startScramble = React.useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    clearScramble();
    const totalSteps = Math.max(8, Math.min(14, label.length));
    let step = 0;

    intervalRef.current = window.setInterval(() => {
      step += 1;
      const resolvedCount = Math.floor((step / totalSteps) * label.length);

      if (step >= totalSteps) {
        clearScramble();
        setDisplayText(label);
        return;
      }

      const next = label
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < resolvedCount) return char;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setDisplayText(next);
    }, 34);
  }, [clearScramble, label]);

  const resetScramble = React.useCallback(() => {
    clearScramble();
    setDisplayText(label);
  }, [clearScramble, label]);

  if (typeof props.href === 'string') {
    const {
      variant = 'light',
      size = 'md',
      icon,
      trailingIcon,
      className,
      href,
      external,
      download,
      onClick,
      'aria-label': ariaLabel,
    } = props;

    const classes = cn(
      'group/btn inline-flex items-center justify-center font-mono font-semibold tracking-normal transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97] select-none whitespace-nowrap outline-none',
      VARIANT_CLASSES[variant],
      SIZE_CLASSES[size],
      className
    );

    if (external || download) {
      return (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          download={download}
          onClick={onClick}
          onMouseEnter={startScramble}
          onMouseLeave={resetScramble}
          aria-label={ariaLabel}
          className={classes}
        >
          <ScrambleContent
            label={label}
            icon={icon}
            trailingIcon={trailingIcon}
            displayText={displayText}
          />
        </a>
      );
    }

    return (
      <Link
        href={href}
        onClick={onClick}
        onMouseEnter={startScramble}
        onMouseLeave={resetScramble}
        aria-label={ariaLabel}
        className={classes}
      >
        <ScrambleContent
          label={label}
          icon={icon}
          trailingIcon={trailingIcon}
          displayText={displayText}
        />
      </Link>
    );
  }

  const {
    variant = 'light',
    size = 'md',
    icon,
    trailingIcon,
    className,
    type = 'button',
    disabled,
    onClick,
    ...rest
  } = props;

  const classes = cn(
    'group/btn inline-flex items-center justify-center font-mono font-semibold tracking-normal transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97] select-none whitespace-nowrap outline-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    disabled && 'opacity-50 cursor-not-allowed',
    className
  );

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={startScramble}
      onMouseLeave={resetScramble}
      className={classes}
      {...rest}
    >
      <ScrambleContent
        label={label}
        icon={icon}
        trailingIcon={trailingIcon}
        displayText={displayText}
      />
    </button>
  );
}
