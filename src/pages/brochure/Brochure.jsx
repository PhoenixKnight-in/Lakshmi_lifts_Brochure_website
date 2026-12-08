import { FileDown, MessageCircle, Mail } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Button from '../../components/ui/Button.jsx';
import Demo from '../../components/ui/Demo.jsx';
import Photo from '../../components/ui/Photo.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { site } from '../../config/site.js';
import { elevators } from '../../data/elevators.js';
import { services } from '../../data/services.js';
import { whatsappHref, mailHref } from '../../lib/contact-links.js';
import styles from './Brochure.module.css';

const ASK = 'Hello Lakshmi Lifts, please send me your brochure.';

/**
 * The company brochure. While the PDF has not been supplied (`site.brochure.file` is empty),
 * the page offers to send it on WhatsApp or by email instead of showing a dead download link.
 */
export default function Brochure() {
  const { file, size } = site.brochure;
  return (
    <>
      <Seo
        title="Brochure"
        description="Download the Lakshmi Lifts brochure: home, passenger, hospital, hydraulic, goods and commercial lifts, and our lift services."
      />
      <PageHead
        title="Our brochure"
        lead="Every lift we make and every service we offer, in one document to keep or share."
      />

      <Section id="brochure" labelledBy="brochure-title">
        <div className={styles.layout}>
          <Photo
            slot="hero-lobby"
            sizes="(max-width: 900px) 100vw, 40vw"
            className={styles.cover}
          />
          <div className={styles.body}>
            <SectionHead id="brochure-title" floor="5.01" title="What is inside" align="stack" />
            <div className={styles.lists}>
              <div>
                <h3 className={styles.listTitle}>Products</h3>
                <ul role="list" className={styles.list}>
                  {elevators.map((e) => (
                    <li key={e.slug}>{e.name}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={styles.listTitle}>Services</h3>
                <ul role="list" className={styles.list}>
                  {services.map((s) => (
                    <li key={s.id}>{s.name}</li>
                  ))}
                </ul>
              </div>
            </div>
            {file ? (
              <div className={styles.actions}>
                <Button href={file} icon={FileDown} download>
                  Download the brochure{size ? ` (PDF, ${size})` : ' (PDF)'}
                </Button>
              </div>
            ) : (
              <Demo className={styles.actions}>
                <p className={styles.pending}>
                  The printable brochure is being prepared. Ask for it and we will send it to you.
                </p>
                <Button
                  href={whatsappHref(ASK)}
                  icon={MessageCircle}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask for it on WhatsApp
                </Button>
                <Button href={mailHref('Brochure request', ASK)} variant="secondary" icon={Mail}>
                  Ask by email
                </Button>
              </Demo>
            )}
          </div>
        </div>
      </Section>

      <QuoteCta />
    </>
  );
}
