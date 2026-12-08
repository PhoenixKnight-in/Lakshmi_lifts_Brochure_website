import { createBrowserRouter } from 'react-router';
import RootLayout from './components/chrome/RootLayout.jsx';
import Home from './pages/home/Home.jsx';

const lazyPage = (load) => async () => ({ Component: (await load()).default });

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
      { path: 'designs', lazy: lazyPage(() => import('./pages/designs/Designs.jsx')) },
      { path: 'services', lazy: lazyPage(() => import('./pages/services/Services.jsx')) },
      {
        path: 'modernization',
        lazy: lazyPage(() => import('./pages/modernization/Modernization.jsx')),
      },
      { path: 'journal', lazy: lazyPage(() => import('./pages/journal/Journal.jsx')) },
      { path: 'journal/:slug', lazy: lazyPage(() => import('./pages/journal/Article.jsx')) },
      {
        path: 'service-areas',
        lazy: lazyPage(() => import('./pages/service-areas/ServiceAreas.jsx')),
      },
      { path: 'contact', lazy: lazyPage(() => import('./pages/contact/Contact.jsx')) },
      { path: 'quote', lazy: lazyPage(() => import('./pages/quote/Quote.jsx')) },
      { path: 'privacy', lazy: lazyPage(() => import('./pages/privacy/Privacy.jsx')) },
      { path: 'credits', lazy: lazyPage(() => import('./pages/credits/Credits.jsx')) },
      { path: '*', lazy: lazyPage(() => import('./pages/not-found/NotFound.jsx')) },
    ],
  },
];

export const router = createBrowserRouter(routes);
