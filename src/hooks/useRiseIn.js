import { useLayoutEffect, useRef } from 'react';

/**
 * One-time "rise in" for a list (the home testimonials, user request 2026-12-09). Returns a ref
 * for the list. While the list is below the screen it carries `data-rise="armed"`, and when it
 * scrolls into view it switches to `data-rise="in"` once; the owner's CSS turns the two states
 * into the motion. The list is never armed without JavaScript, without IntersectionObserver,
 * under reduced motion, or when it is already on screen, so content always shows in place.
 * prerender.mjs removes the attribute from the static HTML.
 */
export function useRiseIn() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return undefined;

    el.dataset.rise = 'armed';
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.dataset.rise = 'in';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -15% 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.rise;
    };
  }, []);
  return ref;
}
