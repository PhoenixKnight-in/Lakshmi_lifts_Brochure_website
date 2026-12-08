import { Link } from 'react-router';
import { ArrowUp } from 'lucide-react';
import Logo from './Logo.jsx';
import Demo from '../ui/Demo.jsx';
import BrandIcon from '../ui/BrandIcon.jsx';
import { site, officeLine } from '../../config/site.js';
import { elevators } from '../../data/elevators.js';
import { services } from '../../data/services.js';
import { telHref, mailHref, whatsappHref } from '../../lib/contact-links.js';
import styles from './Footer.module.css';

const company = [
  { to: '/about', label: 'About' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/brochure', label: 'Brochure' },
  { to: '/service-areas', label: 'Service areas' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const office = site.offices[0];
  return (
    <footer className={`${styles.footer} on-dark`}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo inverse />
            <p className={styles.blurb}>
              Home, passenger, hospital, hydraulic, goods and commercial lifts, designed and built
              in {site.city} and serviced across western {site.region}.
            </p>
            <Demo as="ul" role="list" className={styles.creds}>
              {site.credentials.map((c) => (
                <li key={c.id}>{c.name}</li>
              ))}
            </Demo>
          </div>

          <nav className={styles.cols} aria-label="Footer">
            <div>
              <h2 className={styles.colTitle}>Products</h2>
              <ul role="list">
                <li>
                  <Link to="/elevators" viewTransition>
                    All products
                  </Link>
                </li>
                {elevators.map((e) => (
                  <li key={e.slug}>
                    <Link to={`/elevators/${e.slug}`} viewTransition>
                      {e.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={styles.colTitle}>Services</h2>
              <ul role="list">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link to={`/services#${s.id}`} viewTransition>
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={styles.colTitle}>Company</h2>
              <ul role="list">
                {company.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} viewTransition>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.contactCol}>
              <h2 className={styles.colTitle}>Talk to us</h2>
              <ul role="list">
                <li>
                  <a href={telHref()} className="tabular">
                    {site.contact.phone.display}
                  </a>
                </li>
                <li>
                  <a href={telHref(site.contact.phone2)} className="tabular">
                    {site.contact.phone2.display}
                  </a>
                </li>
                <li>
                  <Demo as="span" when={site.contact.whatsapp.demo}>
                    <a href={whatsappHref()} target="_blank" rel="noreferrer">
                      WhatsApp
                    </a>
                  </Demo>
                </li>
                <li>
                  <a href={mailHref()}>{site.contact.email.value}</a>
                </li>
              </ul>
              <address className={styles.address}>
                {officeLine(office)}, {site.region}
              </address>
              <Demo as="p" when={site.contact.hours.demo} className={styles.hours}>
                {site.contact.hours.value}
              </Demo>
            </div>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {site.name}
          </p>
          <ul role="list" className={styles.legal}>
            <li>
              <Link to="/privacy" viewTransition>
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/credits" viewTransition>
                Photograph credits
              </Link>
            </li>
            {site.socials.map((s) => (
              <li key={s.id}>
                <Demo as="span" when={s.demo}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    <BrandIcon name={s.id} size={16} />
                    {s.label}
                  </a>
                </Demo>
              </li>
            ))}
          </ul>
          <a href="#top" className={styles.toTop}>
            <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
            Back to the top
          </a>
        </div>
      </div>
    </footer>
  );
}
