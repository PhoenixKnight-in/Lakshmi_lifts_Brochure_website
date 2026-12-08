import { Link, useLocation } from 'react-router';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import BrandIcon from '../ui/BrandIcon.jsx';
import { site } from '../../config/site.js';
import { telHref, whatsappHref } from '../../lib/contact-links.js';
import styles from './FloatingActions.module.css';

/**
 * Contact actions that stay in reach, in the brands' colours as the client asked:
 * separate WhatsApp, Call and Instagram tiles on desktop, a bottom bar on tablets and phones.
 * Hidden on /quote and /contact, where the same actions are already on the page.
 */
export default function FloatingActions() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/quote') || pathname.startsWith('/contact')) return null;
  const instagram = site.socials.find((s) => s.id === 'instagram');
  return (
    <aside className={styles.wrap} aria-label="Quick contact">
      <a
        href={whatsappHref()}
        className={`${styles.action} ${styles.whatsapp}`}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={20} strokeWidth={1.5} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a href={telHref()} className={`${styles.action} ${styles.call}`}>
        <Phone size={20} strokeWidth={1.5} aria-hidden="true" />
        <span>Call</span>
      </a>
      {instagram && (
        <a
          href={instagram.url}
          className={`${styles.action} ${styles.instagram}`}
          target="_blank"
          rel="noreferrer"
        >
          <BrandIcon name="instagram" size={20} />
          <span>Instagram</span>
        </a>
      )}
      <Link to="/quote" className={`${styles.action} ${styles.quote}`} viewTransition>
        <FileText size={20} strokeWidth={1.5} aria-hidden="true" />
        <span>Quote</span>
      </Link>
    </aside>
  );
}
