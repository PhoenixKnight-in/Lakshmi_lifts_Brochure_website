import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import styles from './ShaftRail.module.css';

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * The page as a lift shaft (≥1024px, decorative): a hairline with a tick at each floor-coded
 * section and a car that travels down as the visitor scrolls. The site's one scroll-progress
 * element. The car moves by transform only; React re-renders only when the ticks are re-measured.
 */
export default function ShaftRail() {
  const { pathname } = useLocation();
  const railRef = useRef(null);
  const carRef = useRef(null);
  const [ticks, setTicks] = useState([]);
  const ticksRef = useRef([]);

  useEffect(() => {
    let frame = 0;
    let travel = 0;
    let max = 1;

    const paint = () => {
      frame = 0;
      const p = clamp01(window.scrollY / max);
      if (carRef.current)
        carRef.current.style.transform = `translate3d(0, ${(p * travel).toFixed(1)}px, 0)`;
      // The tick the car has reached is drawn darker.
      const rail = railRef.current;
      if (!rail) return;
      let current = -1;
      ticksRef.current.forEach((t, i) => {
        if (t.at <= p + 0.002) current = i;
      });
      rail.querySelectorAll('[data-tick]').forEach((el, i) => {
        el.toggleAttribute('data-reached', i <= current);
      });
    };

    const measure = () => {
      const rail = railRef.current;
      const car = carRef.current;
      if (!rail || !car) return;
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      travel = rail.clientHeight - car.offsetHeight;
      const nav =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 0;
      const next = [...document.querySelectorAll('main [data-floor]')].map((el) => {
        // The scroll position at which this section's head arrives under the header.
        const y = el.getBoundingClientRect().top + window.scrollY - nav - 32;
        return { code: el.dataset.floor, at: clamp01(y / max) };
      });
      const same =
        next.length === ticksRef.current.length &&
        next.every(
          (t, i) =>
            t.code === ticksRef.current[i].code && Math.abs(t.at - ticksRef.current[i].at) < 0.001,
        );
      if (!same) {
        ticksRef.current = next;
        setTicks(next);
      }
      rail.toggleAttribute('data-idle', max <= 1);
      // Paint on the next frame, after React has drawn any new ticks.
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const remeasure = () => requestAnimationFrame(measure);

    remeasure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', remeasure);
    // Lazy routes, fonts and images change the page height after the first paint.
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', remeasure);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <div ref={railRef} className={styles.rail} aria-hidden="true">
      {ticks.map((t, i) => (
        <span
          key={`${t.code}-${i}`}
          className={styles.tick}
          data-tick=""
          style={{ '--at': t.at }}
        />
      ))}
      <span ref={carRef} className={styles.car} />
    </div>
  );
}
