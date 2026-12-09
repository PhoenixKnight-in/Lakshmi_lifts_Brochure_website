import { useState } from 'react';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import Photo from '../ui/Photo.jsx';
import Lightbox from './Lightbox.jsx';
import { photo } from '../../lib/photos.js';
import styles from './ProductGallery.module.css';

/**
 * Product photographs: one large picture with a thumbnail rail and previous/next buttons.
 * The large picture opens the lightbox. The first picture loads eagerly (it is above the fold).
 */
export default function ProductGallery({ slots, label }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(null);
  const items = slots.map((s) => ({ slot: s, title: photo(s).alt }));
  const go = (d) => setCurrent((c) => (c + d + items.length) % items.length);

  return (
    <div className={styles.gallery}>
      <ul role="list" className={styles.rail} aria-label={`${label}: choose a photograph`}>
        {items.map((it, i) => (
          <li key={it.slot}>
            <button
              type="button"
              className={styles.thumb}
              aria-current={i === current ? 'true' : undefined}
              onClick={() => setCurrent(i)}
            >
              <span className="visually-hidden">
                Show photograph {i + 1} of {items.length}
              </span>
              <Photo slot={it.slot} sizes="120px" alt="" className={styles.thumbPhoto} />
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.stage}>
        <button type="button" className={styles.main} onClick={() => setOpen(current)}>
          <span className="visually-hidden">Open larger: </span>
          <Photo
            key={items[current].slot}
            slot={items[current].slot}
            priority={current === 0}
            sizes="(max-width: 900px) 100vw, 400px"
            className={styles.mainPhoto}
          />
          <span className={styles.expand} aria-hidden="true">
            <Expand size={16} strokeWidth={1.5} />
          </span>
        </button>
        {items.length > 1 && (
          <div className={styles.arrows}>
            <button type="button" className={styles.arrow} onClick={() => go(-1)}>
              <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
              <span className="visually-hidden">Previous photograph</span>
            </button>
            <button type="button" className={styles.arrow} onClick={() => go(1)}>
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
              <span className="visually-hidden">Next photograph</span>
            </button>
          </div>
        )}
        <p className={styles.count} aria-live="polite">
          {current + 1} / {items.length}
        </p>
      </div>

      <Lightbox
        items={items}
        index={open}
        onIndex={(i) => {
          setOpen(i);
          setCurrent(i);
        }}
        onClose={() => setOpen(null)}
        label={label}
      />
    </div>
  );
}
