'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

interface SmartBackButtonProps {
  fallbackHref: string;
  storageKey?: string;
  label?: string;
}

/**
 * Context-aware back button:
 * Uses client-side router.back() when arriving from an in-app page (so returning
 * from a note opened on the homepage goes back to the homepage at its scroll position),
 * and falls back cleanly when the detail URL is visited directly or refreshed.
 */
export function SmartBackButton({
  fallbackHref,
  storageKey = 'portfolio_return_origin',
  label = 'Go back',
}: SmartBackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    try {
      const origin = sessionStorage.getItem(storageKey);
      const sameOriginReferrer =
        typeof document !== 'undefined' &&
        document.referrer &&
        new URL(document.referrer).origin === window.location.origin;

      if (window.history.length > 1 && (origin || sameOriginReferrer)) {
        sessionStorage.removeItem(storageKey);
        router.back();
        return;
      }

      if (origin === '/') {
        sessionStorage.removeItem(storageKey);
        router.push('/#notes');
        return;
      }
    } catch {
      // Fallback safely when sessionStorage or referrer parsing is restricted
    }

    router.push(fallbackHref);
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label={label}
      className="w-10 h-10 rounded-[10px] bg-[#f4f4f5] border border-[#e4e4e7] flex items-center justify-center text-[#18181b] hover:bg-[#e4e4e7] active:scale-[0.95] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181b]"
    >
      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
