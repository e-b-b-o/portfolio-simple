'use client';

import * as React from 'react';

/**
 * Reproduces the reference's lightweight desktop wheel smoothing:
 * - Exponential lerp decay (C = 0.10, matching intensity = 50% in reference)
 * - Automatically disabled on mobile/touch viewports (< 768px) and reduced-motion
 * - Yields immediately on inner scrollable elements, touchstart, and browser popstate
 *   so native browser Back scroll restoration works cleanly without lag or drift.
 */
export function SmoothScroll() {
  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    const isMobileOrTouch = () =>
      window.matchMedia('(max-width: 767px)').matches ||
      window.matchMedia('(pointer: coarse)').matches;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqSmallViewport = window.matchMedia('(max-width: 767px)');
    const mqCoarsePointer = window.matchMedia('(pointer: coarse)');

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let lastTime = 0;
    const wheelDecay = 0.1; // Matches intensity=50 in reference smooth scroll
    const anchorDecay = 0.16; // Brisk anchor travel settling flush at section start
    let activeDecay = wheelDecay;

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
      activeDecay = wheelDecay;
      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    const tick = (now: number) => {
      if (reducedMotion.matches || isMobileOrTouch()) {
        stopLoop();
        return;
      }
      const dt = lastTime ? Math.min(0.05, Math.max(0, (now - lastTime) / 1000)) : 1 / 60;
      lastTime = now;

      const alpha = 1 - Math.exp(-activeDecay * 60 * dt);
      currentY += (targetY - currentY) * alpha;

      if (Math.abs(targetY - currentY) < 1.2) {
        window.scrollTo({ top: targetY, behavior: 'instant' });
        rafId = 0;
        lastTime = 0;
        activeDecay = wheelDecay;
        currentY = targetY;
        return;
      }

      window.scrollTo({ top: currentY, behavior: 'instant' });
      rafId = requestAnimationFrame(tick);
    };

    const hasInnerScroll = (path: EventTarget[], deltaY: number): boolean => {
      for (const node of path) {
        if (!(node instanceof HTMLElement)) continue;
        if (node === document.documentElement || node === document.body) break;
        const maxScroll = node.scrollHeight - node.clientHeight;
        if (maxScroll < 1) continue;
        const style = getComputedStyle(node);
        if (/^(auto|scroll|overlay)$/.test(style.overflowY)) {
          const canDown = deltaY > 0 && node.scrollTop < maxScroll - 1;
          const canUp = deltaY < 0 && node.scrollTop > 1;
          if (canDown || canUp) return true;
        }
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (reducedMotion.matches || isMobileOrTouch() || e.ctrlKey || e.metaKey) return;
      if (hasInnerScroll(e.composedPath(), e.deltaY)) return;

      e.preventDefault();
      const lineMultiplier =
        e.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16
          : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? window.innerHeight
            : 1;

      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      activeDecay = wheelDecay;
      targetY = Math.max(0, Math.min(maxScroll, targetY + e.deltaY * lineMultiplier));

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScrollSync = () => {
      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || reducedMotion.matches || isMobileOrTouch()) return;
      const target = e.target as HTMLElement | null;
      const link = target?.closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      if (url.pathname === window.location.pathname && url.hash) {
        const el = document.getElementById(url.hash.slice(1));
        if (el) {
          e.preventDefault();
          window.history.pushState(null, '', url.hash);
          const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          );
          targetY = Math.max(
            0,
            Math.min(maxScroll, Math.round(el.getBoundingClientRect().top + window.scrollY))
          );
          activeDecay = anchorDecay;
          currentY = window.scrollY;
          if (!rafId) rafId = requestAnimationFrame(tick);
        }
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScrollSync, { passive: true });
    window.addEventListener('popstate', stopLoop);
    window.addEventListener('touchstart', stopLoop, { passive: true });
    window.addEventListener('resize', stopLoop, { passive: true });
    document.addEventListener('click', onAnchorClick, true);
    reducedMotion.addEventListener('change', stopLoop);
    mqSmallViewport.addEventListener('change', stopLoop);
    mqCoarsePointer.addEventListener('change', stopLoop);

    return () => {
      stopLoop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScrollSync);
      window.removeEventListener('popstate', stopLoop);
      window.removeEventListener('touchstart', stopLoop);
      window.removeEventListener('resize', stopLoop);
      document.removeEventListener('click', onAnchorClick, true);
      reducedMotion.removeEventListener('change', stopLoop);
      mqSmallViewport.removeEventListener('change', stopLoop);
      mqCoarsePointer.removeEventListener('change', stopLoop);
    };
  }, []);

  return null;
}
