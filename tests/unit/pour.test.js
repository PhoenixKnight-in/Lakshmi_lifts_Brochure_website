import { describe, expect, it } from 'vitest';
import { cubicBezier, ease, letterState, pourProgress, POUR } from '../../src/lib/pour.js';

describe('pour', () => {
  it('evaluates cubic-bezier like CSS', () => {
    const linear = cubicBezier(0, 0, 1, 1);
    expect(linear(0.3)).toBeCloseTo(0.3, 3);
    expect(ease(0)).toBe(0);
    expect(ease(1)).toBe(1);
    // The site curve is a strong ease-out: well past halfway at the midpoint, never overshooting.
    expect(ease(0.5)).toBeGreaterThan(0.85);
    for (let x = 0; x <= 1; x += 0.05) expect(ease(x)).toBeLessThanOrEqual(1.0001);
  });

  it('maps heading position to progress', () => {
    const vh = 1000;
    expect(pourProgress(vh * POUR.from + 10, vh)).toBe(0);
    expect(pourProgress(vh * POUR.to, vh)).toBe(1);
    expect(pourProgress(-500, vh)).toBe(1);
    expect(pourProgress((vh * (POUR.from + POUR.to)) / 2, vh)).toBeCloseTo(0.5, 5);
  });

  it('settles every letter at rest when progress is complete', () => {
    for (let i = 0; i < 40; i++) expect(letterState(1, i, 40)).toBeNull();
  });

  it('starts letters hidden, dropped and stretched, later letters behind earlier ones', () => {
    const first = letterState(0, 0, 10);
    expect(first.opacity).toBe(0);
    expect(first.y).toBeCloseTo(POUR.drop, 5);
    expect(first.scaleY).toBeCloseTo(POUR.stretch, 5);
    expect(first.scaleX).toBeLessThan(1);
    const a = letterState(0.4, 0, 10);
    const b = letterState(0.4, 9, 10);
    expect(a.opacity).toBeGreaterThan(b.opacity);
    expect(a.y).toBeLessThan(b.y);
  });
});
