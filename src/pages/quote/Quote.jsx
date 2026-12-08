import { Phone, MessageCircle } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section from '../../components/ui/Section.jsx';
import Demo from '../../components/ui/Demo.jsx';
import QuoteForm from './QuoteForm.jsx';
import { site } from '../../config/site.js';
import { process } from '../../data/services.js';
import { telHref, whatsappHref } from '../../lib/contact-links.js';
import styles from './Quote.module.css';

export default function Quote() {
  return (
    <>
      <Seo
        title="Request a quote"
        description="Tell Lakshmi Lifts about your building in three short steps. We visit to measure, then send a drawing and a fixed quotation."
      />
      <PageHead
        title="Request a quotation"
        lead="Three short steps: the lift you need, your site, and how to reach you. We then visit to measure and send a drawing with a fixed price."
      />
      <Section id="quote-form" aria-label="Quote request">
        <div className={styles.layout}>
          <div className={styles.formCol}>
            <QuoteForm />
          </div>
          <aside className={styles.aside} aria-label="What happens next">
            <h2 className={styles.asideTitle}>What happens next</h2>
            <ol role="list" className={styles.next}>
              {process.slice(0, 3).map((p) => (
                <li key={p.step} className={styles.nextItem}>
                  <span className={styles.nextNo}>{p.step}</span>
                  <span>
                    <span className={styles.nextTitle}>{p.title}</span>
                    {p.text}
                  </span>
                </li>
              ))}
            </ol>
            <Demo className={styles.direct}>
              <p className={styles.directTitle}>Rather talk now?</p>
              <a href={telHref()} className={styles.directLink}>
                <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                <span className="tabular">{site.contact.phone.display}</span>
              </a>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noreferrer"
                className={styles.directLink}
              >
                <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
                WhatsApp us
              </a>
            </Demo>
          </aside>
        </div>
      </Section>
    </>
  );
}
