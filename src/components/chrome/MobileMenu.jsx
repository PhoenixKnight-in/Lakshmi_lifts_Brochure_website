import { useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router';
import { X, Phone, MessageCircle } from 'lucide-react';
import { floors } from '../../config/floors.js';
import { elevators } from '../../data/elevators.js';
import { site } from '../../config/site.js';
import { telHref, whatsappHref } from '../../lib/contact-links.js';
import Button from '../ui/Button.jsx';
import styles from './MobileMenu.module.css';

/** Full-screen menu as a modal <dialog>: native focus trap, Escape closes, focus returns. */
export default function MobileMenu({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) document.documentElement.style.overflow = '';
  }, [open]);

  return (
    <dialog
      id="mobile-menu"
      ref={ref}
      className={styles.dialog}
      aria-label="Site menu"
      onClose={onClose}
    >
      <div className={styles.top}>
        <p className={styles.title}>Directory</p>
        <button type="button" className={styles.close} onClick={onClose}>
          <X size={20} strokeWidth={1.5} aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>
      <nav aria-label="Mobile">
        <ul role="list" className={styles.floors}>
          {[...floors].reverse().map((f) => (
            <li key={f.id}>
              <NavLink to={f.path} className={styles.floor} end={f.path === '/'} viewTransition>
                <span className={styles.code}>{f.code}</span>
                <span>{f.label}</span>
              </NavLink>
              {f.id === 'elevators' && (
                <ul role="list" className={styles.sub}>
                  {elevators.map((e) => (
                    <li key={e.slug}>
                      <Link to={`/elevators/${e.slug}`} className={styles.subLink} viewTransition>
                        {e.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.bottom}>
        <Button to="/quote">Request a quote</Button>
        <div className={styles.contact}>
          <a href={telHref()} className={styles.contactLink}>
            <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
            {site.contact.phone.display}
          </a>
          <a href={whatsappHref()} className={styles.contactLink} target="_blank" rel="noreferrer">
            <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </dialog>
  );
}
