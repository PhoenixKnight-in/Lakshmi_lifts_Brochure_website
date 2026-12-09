import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/instrument-sans/index.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/type.css';
import './styles/intro.css';
import { router } from './router.jsx';

function start() {
  // The static shell and prerendered pages carry head tags for crawlers; React renders its own.
  document.querySelectorAll('[data-shell], [data-prerendered]').forEach((el) => el.remove());
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

// Keep the prerendered HTML on screen until the first route's code has loaded,
// so the page never flashes empty while a lazy route arrives.
if (router.state.initialized) start();
else {
  const stop = router.subscribe((state) => {
    if (state.initialized) {
      stop();
      start();
    }
  });
}
