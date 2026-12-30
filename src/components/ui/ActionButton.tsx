import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonVariant = 'light' | 'ghost-dark' | 'secondary' | 'dark';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: React.ReactNode;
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
    'bg-black/40 text-white border border-white/25 hover:bg-white/10 hover:border-white/40 focus-visible:ring-2 focus-visible:ring-white/60',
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
 * Reference-matched rolling label button:
 * Dual vertical label inside overflow-hidden frame slides smoothly on hover.
 */
function RollingContent({
  children,
  icon,
  trailingIcon,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}) {
  return (
    <>
      {icon ? <span className="shrink-0 flex items-center">{icon}</span> : null}
      <span className="relative inline-flex h-[18px] overflow-hidden leading-[18px]">
        <span className="inline-flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-1/2 motion-reduce:transition-none motion-reduce:group-hover/btn:translate-y-0">
          <span className="inline-flex items-center h-[18px] whitespace-nowrap">{children}</span>
          <span
            aria-hidden="true"
            className="inline-flex items-center h-[18px] whitespace-nowrap"
          >
            {children}
          </span>
        </span>
      </span>
      {trailingIcon ? <span className="shrink-0 flex items-center">{trailingIcon}</span> : null}
    </>
  );
}

/** Interactive rolling-label button supporting Next.js links, downloads, and native buttons. */
export function ActionButton(props: ActionButtonProps) {
  if (typeof props.href === 'string') {
    const {
      children,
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
      'group/btn inline-flex items-center justify-center font-mono font-semibold tracking-normal transition-colors duration-200 select-none whitespace-nowrap outline-none',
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
          aria-label={ariaLabel}
          className={classes}
        >
          <RollingContent icon={icon} trailingIcon={trailingIcon}>
            {children}
          </RollingContent>
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        <RollingContent icon={icon} trailingIcon={trailingIcon}>
          {children}
        </RollingContent>
      </Link>
    );
  }

  const {
    children,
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
    'group/btn inline-flex items-center justify-center font-mono font-semibold tracking-normal transition-colors duration-200 select-none whitespace-nowrap outline-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    disabled && 'opacity-50 cursor-not-allowed',
    className
  );

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes} {...rest}>
      <RollingContent icon={icon} trailingIcon={trailingIcon}>
        {children}
      </RollingContent>
    </button>
  );
}
