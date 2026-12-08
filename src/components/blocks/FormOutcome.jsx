import { useEffect, useRef } from 'react';
import { Phone, MessageCircle, Mail, RotateCcw, Check } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { site } from '../../config/site.js';
import { telHref, whatsappHref, mailHref } from '../../lib/contact-links.js';
import styles from './FormOutcome.module.css';

/**
 * What the visitor sees after submitting:
 * - `sent`: confirmation from the form service
 * - `failed`: the reason, a retry, and other ways to reach us with the details pre-filled
 * - `handoff`: online sending is not configured, so offer WhatsApp/email with the details pre-filled
 * Focus moves to the heading so screen-reader users hear the outcome.
 */
export default function FormOutcome({ status, reason, summary, subject, onRetry, sentText }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
  }, [status]);

  if (status === 'sent')
    return (
      <div className={`${styles.box} ${styles.sent}`} role="status">
        <h2 ref={ref} tabIndex={-1} className={styles.title}>
          <Check size={20} strokeWidth={1.5} aria-hidden="true" />
          Request sent
        </h2>
        <p>{sentText}</p>
        <Button to="/" variant="secondary">
          Back to the home page
        </Button>
      </div>
    );

  const alternatives = (
    <div className={styles.alts}>
      <Button href={whatsappHref(summary)} icon={MessageCircle} target="_blank" rel="noreferrer">
        Send on WhatsApp
      </Button>
      <Button href={mailHref(subject, summary)} variant="secondary" icon={Mail}>
        Send by email
      </Button>
      <Button href={telHref()} variant="secondary" icon={Phone}>
        Call {site.contact.phone.display}
      </Button>
    </div>
  );

  if (status === 'handoff')
    return (
      <div className={styles.box} role="status">
        <h2 ref={ref} tabIndex={-1} className={styles.title}>
          Send your details on WhatsApp or by email
        </h2>
        <p>
          Online sending from this page is being set up. Your answers are filled in below; choose
          how to send them and nothing needs to be typed again.
        </p>
        {alternatives}
        <pre className={styles.preview}>{summary}</pre>
      </div>
    );

  return (
    <div className={`${styles.box} ${styles.failed}`} role="alert">
      <h2 ref={ref} tabIndex={-1} className={styles.title}>
        Your request did not go through
      </h2>
      <p>{reason} Your answers are still in the form. Try again, or send them another way.</p>
      <div className={styles.alts}>
        <Button onClick={onRetry} icon={RotateCcw}>
          Try again
        </Button>
      </div>
      {alternatives}
    </div>
  );
}
