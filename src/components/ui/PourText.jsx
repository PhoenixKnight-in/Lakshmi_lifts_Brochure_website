import { createContext, useContext, useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { registerPour } from '../../lib/pour.js';
import styles from './PourText.module.css';

const PourContext = createContext(false);

/** Turns on the pour for every PourText inside it. Used on the home page only. */
export function PourScroll({ children }) {
  return <PourContext value={true}>{children}</PourContext>;
}

const noop = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

/**
 * Heading text whose letters pour into place as the visitor scrolls (inside <PourScroll>).
 * Plain text everywhere else, under reduced motion, and in prerendered HTML (prerender.mjs
 * collapses `data-pour` back to its text), so nothing is ever hidden without JavaScript.
 * The visual letters are aria-hidden; screen readers get the whole string once.
 * @param {{ children: string, className?: string }} props
 */
export default function PourText({ children, className }) {
  const on = useContext(PourContext);
  const client = useIsClient();
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const text = typeof children === 'string' ? children : null;
  const split = Boolean(on && client && !reduced && text);

  useLayoutEffect(() => {
    if (!split || !ref.current) return undefined;
    return registerPour(ref.current);
  }, [split, text]);

  if (!split) return className ? <span className={className}>{children}</span> : children;

  return (
    <span ref={ref} className={className} data-pour={text}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {text.split(/(\s+)/).map((word, w) =>
          /^\s+$/.test(word) ? (
            word
          ) : (
            <span key={w} className={styles.word}>
              {Array.from(word).map((ch, c) => (
                <span key={c} className={styles.letter} data-pour-letter="">
                  {ch}
                </span>
              ))}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
