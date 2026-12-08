import { FileDown, ExternalLink, MessageCircle, Mail } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Button from '../../components/ui/Button.jsx';
import Demo from '../../components/ui/Demo.jsx';
import Photo from '../../components/ui/Photo.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { site } from '../../config/site.js';
import { whatsappHref, mailHref } from '../../lib/contact-links.js';
import styles from './Brochure.module.css';

const ASK = 'Hello Lakshmi Lifts, please send me your brochure.';

/**
 * The company brochure: its cover, what is inside, and the PDF to download or open.
 * If `site.brochure.file` is ever emptied, the page offers to send it on WhatsApp or by email
 * instead of showing a dead download link.
 */
export default function Brochure() {
  const { file, size, pages, contents } = site.brochure;
  const facts = ['PDF', pages && `${pages} pages`, size].filter(Boolean).join(', ');
  return (
    <>
      <Seo
        title="Brochure"
        description="Download the Lakshmi Lifts brochure: our lifts, cabin and door finishes, components and load capacity and dimension tables."
      />
      <PageHead
        title="Our brochure"
        lead="Our lifts, finishes, components and size tables in one document to keep or share."
      />

      <Section id="brochure" labelledBy="brochure-title">
        <div className={styles.layout}>
          <Photo
            slot="brochure-cover"
            sizes="(max-width: 900px) 100vw, 40vw"
            className={styles.cover}
          />
          <div className={styles.body}>
            <SectionHead id="brochure-title" floor="5.01" title="What is inside" align="stack" />
            <ol role="list" className={styles.list}>
              {contents.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ol>
            {file ? (
              <div className={styles.actions}>
                <p id="brochure-facts" className={styles.facts}>
                  {facts}
                </p>
                <Button
                  href={file}
                  icon={FileDown}
                  download="Lakshmi Lifts brochure.pdf"
                  aria-describedby="brochure-facts"
                >
                  Download the brochure
                </Button>
                <Button
                  href={file}
                  variant="secondary"
                  icon={ExternalLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open it in your browser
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
