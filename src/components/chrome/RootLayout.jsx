import { useEffect, useRef, useState, Suspense } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import FloatingActions from './FloatingActions.jsx';
import ShaftRail from './ShaftRail.jsx';
import { travelDirection } from '../../config/floors.js';
import styles from './RootLayout.module.css';

export default function RootLayout() {
  const { pathname, search } = useLocation();
  const lastPath = useRef(null);
  // Travel direction from the previous floor, derived when the route changes.
  const [travel, setTravel] = useState({ path: pathname, direction: 'none' });
  if (travel.path !== pathname) {
    setTravel({ path: pathname, direction: travelDirection(travel.path, pathname) });
  }
  const { direction } = travel;

  // Placeholder review mode (?demo=1)
  useEffect(() => {
    document.documentElement.classList.toggle('show-demo', new URLSearchParams(search).has('demo'));
  }, [search]);

  // After client-side navigation, move focus to the new page's h1 so screen readers announce it.
  useEffect(() => {
    // First render (and the StrictMode re-run of it) is not a navigation.
    if (lastPath.current === null || lastPath.current === pathname) {
      lastPath.current = pathname;
      return;
    }
    lastPath.current = pathname;
    document.documentElement.dataset.travel = direction;
    const h1 = document.querySelector('main h1');
    if (h1) {
      h1.setAttribute('tabindex', '-1');
      h1.focus({ preventScroll: true });
    }
  }, [pathname, direction]);

  const hasBar = !pathname.startsWith('/quote') && !pathname.startsWith('/contact');

  return (
    <div className={`${styles.root} ${hasBar ? styles.withBar : ''}`}>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <Header direction={direction} />
      <main id="top" className={styles.main}>
        <Suspense fallback={<div className={styles.loading} aria-hidden="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingActions />
      <ShaftRail />
      <ScrollRestoration />
    </div>
  );
}
