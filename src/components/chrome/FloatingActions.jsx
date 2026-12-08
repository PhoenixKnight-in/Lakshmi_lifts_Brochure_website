import { Link, useLocation } from 'react-router';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { telHref, whatsappHref } from '../../lib/contact-links.js';
import styles from './FloatingActions.module.css';

/**
 * Contact actions that stay in reach: a compact stack on desktop, a bottom bar on phones.
 * Hidden on /quote and /contact, where the same actions are already on the page.
 */
export default function FloatingActions() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/quote') || pathname.startsWith('/contact')) return null;
  return (
    <aside className={styles.wrap} aria-label="Quick contact">
      <a href={telHref()} className={styles.action}>
        <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
        <span>Call</span>
      </a>
      <a href={whatsappHref()} className={styles.action} target="_blank" rel="noreferrer">
        <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <Link to="/quote" className={`${styles.action} ${styles.quote}`} viewTransition>
        <FileText size={18} strokeWidth={1.5} aria-hidden="true" />
        <span>Quote</span>
      </Link>
    </aside>
  );
}
