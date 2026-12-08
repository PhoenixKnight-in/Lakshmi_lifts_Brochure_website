import { useState } from 'react';
import { Expand, FileClock } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section from '../../components/ui/Section.jsx';
import Demo from '../../components/ui/Demo.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import Lightbox from '../../components/blocks/Lightbox.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { certificates } from '../../data/certificates.js';
import styles from './Certificates.module.css';

// Watermarked, reduced copies made by `npm run certificates`. Originals are never served.
const images = Object.fromEntries(
  Object.entries(
    import.meta.glob('../../assets/certificates/*.webp', {
      eager: true,
      import: 'default',
      query: '?url',
    }),
  ).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]),
);

const block = (e) => e.preventDefault();

/** A certificate image that cannot be dragged out or saved from the context menu. */
function ViewOnly({ src, alt, className = '' }) {
  return (
    // Blocking the context menu and drag is a deterrent, not a security boundary.
    <div className={`${styles.viewOnly} ${className}`} onContextMenu={block} onDragStart={block}>
      <img src={src} alt={alt} draggable="false" />
      <span className={styles.shield} aria-hidden="true" />
    </div>
  );
}

export default function Certificates() {
  const [index, setIndex] = useState(null);
  const shown = certificates.filter((c) => images[c.id]);
  const items = shown.map((c) => ({
    title: c.title,
    text: [c.detail, c.number && `No. ${c.number}`, c.issuer].filter(Boolean).join(' · '),
    node: <ViewOnly src={images[c.id]} alt={`${c.title} certificate`} className={styles.large} />,
  }));

  return (
    <>
      <Seo
        title="Certificates"
        description="Licences and certifications held by Lakshmi Lifts, Coimbatore, shown for viewing."
      />
      <PageHead
        title="Our licences and certificates"
        lead="Shown here for viewing only. Ask to see the originals at our office in Chinniyampalayam, Coimbatore."
      />

      <Section id="certificates" labelledBy="certificates-title">
        <h2 id="certificates-title" className="visually-hidden">
          Certificates
        </h2>
        <Demo as="ul" role="list" when={certificates.some((c) => c.demo)} className={styles.grid}>
          {certificates.map((c) => {
            const i = shown.indexOf(c);
            return (
              <li key={c.id} className={styles.item}>
                {images[c.id] ? (
                  <button type="button" className={styles.open} onClick={() => setIndex(i)}>
                    <span className="visually-hidden">View larger: </span>
                    <ViewOnly src={images[c.id]} alt={`${c.title} certificate`} />
                    <span className={styles.expand} aria-hidden="true">
                      <Expand size={16} strokeWidth={1.5} />
                    </span>
                  </button>
                ) : (
                  <div className={styles.pending}>
                    <FileClock size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span>Scan to follow</span>
                  </div>
                )}
                <h3 className={styles.title}>{c.title}</h3>
                <p className={styles.detail}>{c.detail}</p>
                {c.number && <p className={styles.meta}>No. {c.number}</p>}
              </li>
            );
          })}
        </Demo>
        <p className={styles.note}>
          Certificates are shown for viewing only and cannot be downloaded from this site.{' '}
          <TextLink to="/contact">Ask for a copy with your quotation</TextLink>
        </p>
      </Section>

      <Lightbox
        items={items}
        index={index}
        onIndex={setIndex}
        onClose={() => setIndex(null)}
        label="Certificate"
      />

      <QuoteCta />
    </>
  );
}
