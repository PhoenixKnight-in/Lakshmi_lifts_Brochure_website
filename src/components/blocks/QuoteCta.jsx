import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import Section from '../ui/Section.jsx';
import Button from '../ui/Button.jsx';
import PourText from '../ui/PourText.jsx';
import { site } from '../../config/site.js';
import { telHref, whatsappHref } from '../../lib/contact-links.js';
import styles from './QuoteCta.module.css';

/**
 * Closing band used at the foot of most pages: a statement, the quote button, call and WhatsApp.
 * `to` lets a page prefill the quote form (e.g. `/quote?type=goods`).
 */
export default function QuoteCta({
  title = 'Tell us about your building.',
  runOn = 'We will come and measure it',
  to = '/quote',
  label = 'Request a quote',
  whatsappText,
}) {
  return (
    <Section id="request-quote" tone="dark" labelledBy="cta-title" className={styles.band}>
      <div className={styles.grid}>
        <h2 id="cta-title" className={styles.title}>
          <PourText>{title}</PourText> {runOn && <PourText className="run-on">{runOn}</PourText>}
        </h2>
        <div className={styles.actions}>
          <Button to={to} icon={ArrowRight}>
            {label}
          </Button>
          <div className={styles.links}>
            <a href={telHref()} className={styles.link}>
              <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
              <span className="tabular">{site.contact.phone.display}</span>
            </a>
            <a
              href={whatsappHref(whatsappText)}
              className={styles.link}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
