import { createBrowserRouter, redirect } from 'react-router';
import RootLayout from './components/chrome/RootLayout.jsx';
import Home from './pages/home/Home.jsx';

const lazyPage = (load) => async () => ({ Component: (await load()).default });

/**
 * Pages removed in client change round 1. Static hosts answer these from public/_redirects
 * with a 301; these routes do the same for in-app navigation and the dev server.
 */
export const movedRoutes = [
  { from: '/designs', to: '/elevators' },
  { from: '/modernization', to: '/services#repair' },
  { from: '/journal', to: '/' },
  { from: '/journal/*', to: '/' },
  { from: '/elevators/stretcher', to: '/elevators/hospital' },
];

export const routes = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'about', lazy: lazyPage(() => import('./pages/about/About.jsx')) },
      { path: 'elevators', lazy: lazyPage(() => import('./pages/elevators/Elevators.jsx')) },
      {
        path: 'elevators/:slug',
        lazy: lazyPage(() => import('./pages/elevators/ElevatorDetail.jsx')),
      },
      { path: 'services', lazy: lazyPage(() => import('./pages/services/Services.jsx')) },
      {
        path: 'certificates',
        lazy: lazyPage(() => import('./pages/certificates/Certificates.jsx')),
      },
      { path: 'brochure', lazy: lazyPage(() => import('./pages/brochure/Brochure.jsx')) },
      {
        path: 'service-areas',
        lazy: lazyPage(() => import('./pages/service-areas/ServiceAreas.jsx')),
      },
      { path: 'contact', lazy: lazyPage(() => import('./pages/contact/Contact.jsx')) },
      { path: 'quote', lazy: lazyPage(() => import('./pages/quote/Quote.jsx')) },
      { path: 'privacy', lazy: lazyPage(() => import('./pages/privacy/Privacy.jsx')) },
      { path: 'credits', lazy: lazyPage(() => import('./pages/credits/Credits.jsx')) },
      ...movedRoutes.map((m) => ({ path: m.from.slice(1), loader: () => redirect(m.to) })),
      { path: '*', lazy: lazyPage(() => import('./pages/not-found/NotFound.jsx')) },
    ],
  },
];

export const router = createBrowserRouter(routes);
