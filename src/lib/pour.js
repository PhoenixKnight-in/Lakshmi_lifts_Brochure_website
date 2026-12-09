/*! @license Pour: ported from React Bits "Scroll Float", https://github.com/DavidHDev/react-bits
  Copyright (c) 2026 David Haz. MIT + Commons Clause License Condition v1.0
  (https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md): used as part of this website only,
  never sold or redistributed on its own. */

/*
  Scroll-linked heading letters that drop into place, stretched, and settle. Changes from the
  original: no GSAP or ScrollTrigger, the site's single easing curve instead of back.inOut, a gentler
  stretch, transform and opacity only.
*/

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** A cubic-bezier timing function, as CSS defines it: returns y for x in [0, 1]. */
export function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (t) => ((ax * t + bx) * t + cx) * t;
  const sy = (t) => ((ay * t + by) * t + cy) * t;
  const dx = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = sx(t) - x;
      if (Math.abs(err) < 1e-5) break;
      const d = dx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    // Bisection fallback for flat spots in the curve.
    if (Math.abs(sx(t) - x) > 1e-4) {
      let lo = 0;
      let hi = 1;
      t = x;
      for (let i = 0; i < 20; i++) {
        if (sx(t) < x) lo = t;
        else hi = t;
        t = (lo + hi) / 2;
      }
    }
    return sy(t);
  };
}

/** The site's one easing curve (tokens.css --ease). */
export const ease = cubicBezier(0.22, 1, 0.36, 1);

export const POUR = {
  /** Delay between letters, as a share of one letter's run. */
  stagger: 0.035,
  /** Start offset below the resting line, in % of the letter's own height. */
  drop: 110,
  /** Vertical stretch at the start; the width narrows to keep the letter's volume. */
  stretch: 1.9,
  /** Viewport heights: the pour begins as the heading's top crosses `from` and ends at `to`. */
  from: 1,
  to: 0.6,
};

/**
 * Scroll progress of one heading, 0 (unpoured) to 1 (at rest).
 * @param {number} top  the heading's top edge relative to the viewport, in px
 * @param {number} vh   viewport height in px
 */
export function pourProgress(top, vh) {
  const start = vh * POUR.from;
  const end = vh * POUR.to;
  return clamp01((start - top) / (start - end));
}

/**
 * The state of letter `i` of `n` at heading progress `p`.
 * Returns null when the letter is at rest, so callers can clear its inline style.
 */
export function letterState(p, i, n) {
  const span = 1 + POUR.stagger * Math.max(0, n - 1);
  const local = clamp01(p * span - i * POUR.stagger);
  if (local >= 1) return null;
  const e = ease(local);
  const squeeze = POUR.stretch ** -0.43;
  return {
    opacity: clamp01(local * 1.8),
    y: POUR.drop * (1 - e),
    scaleY: POUR.stretch + (1 - POUR.stretch) * e,
    scaleX: squeeze + (1 - squeeze) * e,
  };
}

/* One shared scroll listener for every pouring heading on the page. */
const items = new Set();
let frame = 0;

function paint(item) {
  const vh = window.innerHeight || 1;
  const p = pourProgress(item.el.getBoundingClientRect().top, vh);
  if (p === item.last) return;
  item.last = p;
  const n = item.letters.length;
  item.letters.forEach((letter, i) => {
    const s = letterState(p, i, n);
    if (!s) {
      letter.style.transform = '';
      letter.style.opacity = '';
      return;
    }
    letter.style.opacity = String(s.opacity);
    letter.style.transform = `translate3d(0, ${s.y.toFixed(2)}%, 0) scale(${s.scaleX.toFixed(3)}, ${s.scaleY.toFixed(3)})`;
  });
}

function paintAll() {
  frame = 0;
  items.forEach(paint);
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(paintAll);
}

/**
 * Starts pouring the letters inside `el` (elements marked `data-pour-letter`).
 * Returns the cleanup function.
 */
export function registerPour(el) {
  const item = { el, letters: Array.from(el.querySelectorAll('[data-pour-letter]')), last: -1 };
  items.add(item);
  if (items.size === 1) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
  paint(item);
  return () => {
    items.delete(item);
    if (items.size === 0) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}
