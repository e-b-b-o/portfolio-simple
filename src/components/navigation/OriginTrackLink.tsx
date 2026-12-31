'use client';

import * as React from 'react';
import Link, { type LinkProps } from 'next/link';
import { usePathname } from 'next/navigation';

interface OriginTrackLinkProps extends LinkProps {
  storageKey: string;
  children: React.ReactNode;
  className?: string;
  'aria-label'?: string;
}

/**
 * Stores the current pathname into sessionStorage before navigating to a detail
 * page so SmartBackButton can restore the originating section or view accurately.
 */
export function OriginTrackLink({
  storageKey,
  children,
  onClick,
  ...props
}: OriginTrackLinkProps & { onClick?: React.MouseEventHandler<HTMLAnchorElement> }) {
  const pathname = usePathname();

  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    try {
      sessionStorage.setItem(storageKey, pathname || '/');
      if (pathname === '/' && window.location.hash) {
        window.history.replaceState(window.history.state, '', '/');
      }
    } catch {
      // Ignore storage or history errors in restricted browsing contexts
    }
    onClick?.(e);
  };

  return (
    <Link {...props} onClick={handleClick}>
      {children}
    </Link>
  );
}
