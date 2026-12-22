import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function smoothScrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

export function smoothScrollToHash(hash: string): boolean {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  return true;
}

export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      if (smoothScrollToHash(hash)) return;

      // Retry briefly in case the target route's section is still mounting
      let attempts = 0;
      let frameId = 0;
      const tryScroll = () => {
        attempts += 1;
        if (smoothScrollToHash(hash) || attempts >= 12) return;
        frameId = window.requestAnimationFrame(tryScroll);
      };
      frameId = window.requestAnimationFrame(tryScroll);
      return () => window.cancelAnimationFrame(frameId);
    }

    smoothScrollToTop();
  }, [pathname, search, hash]);

  return null;
}
