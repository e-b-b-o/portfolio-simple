'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Mail } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '@/data/site';
import { ActionButton } from '@/components/ui/ActionButton';
import { cn } from '@/lib/utils';

/**
 * Reference-faithful floating frosted-glass pill navbar on desktop (>= 810px)
 * and full-width floating bar with slide-down dark drawer on mobile (< 810px).
 */
export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const toggleBtnRef = React.useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = React.useRef<HTMLAnchorElement>(null);

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (href.startsWith('/#') && pathname === '/') {
      const desktopSmoothActive =
        !prefersReduced &&
        window.matchMedia('(min-width: 768px)').matches &&
        !window.matchMedia('(pointer: coarse)').matches;
      if (desktopSmoothActive) {
        // Defer to SmoothScroll's desktop exponential lerp anchor handler
        return;
      }

      const id = href.slice(2);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        window.history.pushState(null, '', `/#${id}`);
        requestAnimationFrame(() => {
          const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY));
          window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
        });
      }
    }
  };

  // Close drawer on route change
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close mobile drawer automatically when resizing to desktop (>= 810px)
  React.useEffect(() => {
    const mq = window.matchMedia('(min-width: 810px)');
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Handle Escape key and focus restoration
  React.useEffect(() => {
    if (!mobileOpen) return;
    const frame = requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop Floating Pill (>= 810px) */}
      <nav
        aria-label="Primary navigation"
        className="hidden min-[810px]:flex fixed top-3 left-1/2 -translate-x-1/2 z-50 items-center gap-5 bg-[#52525b]/75 backdrop-blur-xl border border-white/20 shadow-nav-pill rounded-[12px] p-1.5 pr-1.5 max-w-[calc(100vw-32px)]"
      >
        <Link
          href="/"
          aria-label={`${SITE_CONFIG.name}, home`}
          className="relative w-9 h-9 rounded-[8px] overflow-hidden shrink-0 ring-1 ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Image
            src="/images/ebisa-avatar.webp"
            alt={SITE_CONFIG.name}
            width={36}
            height={36}
            priority
            className="w-full h-full object-cover"
          />
        </Link>

        <ul className="flex items-center gap-4 lg:gap-5 px-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'font-mono text-[13px] font-semibold uppercase tracking-[0.02em] whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] rounded px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                    active ? 'text-white' : 'text-[#e4e4e7]/85 hover:text-white'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <ActionButton
          href="/contact"
          variant="light"
          size="md"
          icon={<Mail className="w-3.5 h-3.5 text-[#18181b]" aria-hidden="true" />}
        >
          Get in touch
        </ActionButton>
      </nav>

      {/* Mobile Floating Bar & Slide-Down Drawer (< 810px) */}
      <div className="min-[810px]:hidden fixed top-3 inset-x-4 z-50">
        <nav
          aria-label="Mobile navigation"
          className="flex items-center justify-between bg-[#52525b]/80 backdrop-blur-xl border border-white/20 shadow-nav-pill rounded-[12px] p-1.5"
        >
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.name}, home`}
            onClick={() => setMobileOpen(false)}
            className="relative w-9 h-9 rounded-[8px] overflow-hidden shrink-0 ring-1 ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Image
              src="/images/ebisa-avatar.webp"
              alt={SITE_CONFIG.name}
              width={36}
              height={36}
              priority
              className="w-full h-full object-cover"
            />
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-[8px] text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span
              className={cn(
                'block w-4 h-[1.5px] bg-white rounded-full transition-transform duration-200 origin-center',
                mobileOpen && 'translate-y-[3.25px] rotate-45'
              )}
            />
            <span
              className={cn(
                'block w-4 h-[1.5px] bg-white rounded-full transition-transform duration-200 origin-center',
                mobileOpen && '-translate-y-[3.25px] -rotate-45'
              )}
            />
          </button>
        </nav>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 bg-[#121214]/95 backdrop-blur-2xl border border-white/15 rounded-[16px] p-6 shadow-2xl"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, idx) => (
                  <li key={item.href}>
                    <Link
                      ref={idx === 0 ? firstMobileLinkRef : undefined}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={cn(
                        'block py-2 font-sans text-[20px] font-medium tracking-tight transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                        isActive(item.href) ? 'text-white' : 'text-zinc-200 hover:text-white'
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'block py-2 font-sans text-[20px] font-medium tracking-tight transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                      isActive('/contact') ? 'text-white' : 'text-zinc-200 hover:text-white'
                    )}
                  >
                    Contact
                  </Link>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-white/10">
                <ActionButton
                  href="/contact"
                  variant="light"
                  size="lg"
                  onClick={() => setMobileOpen(false)}
                  icon={<Mail className="w-4 h-4 text-[#18181b]" aria-hidden="true" />}
                  className="w-full"
                >
                  Get in touch
                </ActionButton>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
