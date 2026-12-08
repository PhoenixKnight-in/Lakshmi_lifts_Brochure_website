import { useState } from 'react';
import { Expand } from 'lucide-react';
import Photo from '../ui/Photo.jsx';
import Lightbox from './Lightbox.jsx';
import { photo } from '../../lib/photos.js';
import styles from './Gallery.module.css';

/** Grid of photographs; each opens the lightbox at that picture. */
export default function Gallery({ slots, label }) {
  const [index, setIndex] = useState(null);
  const items = slots.map((s) => ({ slot: s, title: photo(s).alt }));
  return (
    <>
      <ul role="list" className={styles.grid}>
        {items.map((it, i) => (
          <li key={it.slot} className={i === 0 ? styles.first : undefined}>
            <button type="button" className={styles.thumb} onClick={() => setIndex(i)}>
              <span className="visually-hidden">Open larger: </span>
              <Photo
                slot={it.slot}
                sizes={i === 0 ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 50vw, 25vw'}
                className={styles.photo}
              />
              <span className={styles.open} aria-hidden="true">
                <Expand size={16} strokeWidth={1.5} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox
        items={items}
        index={index}
        onIndex={setIndex}
        onClose={() => setIndex(null)}
        label={label}
      />
    </>
  );
}
