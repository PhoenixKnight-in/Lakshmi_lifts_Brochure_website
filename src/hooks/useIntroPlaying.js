import { useSyncExternalStore } from 'react';

/*
  The splash (index.html + styles/intro.css) marks <html data-intro="on"> while its doors are
  closed and fires `ll:intro-end` when it has gone. False during prerender and on every page
  load where the splash does not run.
*/
const subscribe = (cb) => {
  window.addEventListener('ll:intro-end', cb);
  return () => window.removeEventListener('ll:intro-end', cb);
};

/** True while the home page splash is on screen. */
export function useIntroPlaying() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.getAttribute('data-intro') === 'on',
    () => false,
  );
}
