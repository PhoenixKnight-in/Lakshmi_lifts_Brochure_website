import { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Dialog from '../ui/Dialog.jsx';
import Photo from '../ui/Photo.jsx';
import { photo } from '../../lib/photos.js';
import styles from './Lightbox.module.css';

/**
 * Full-size viewer for a list of items ({ slot?, node?, title, text? }): a photograph slot, or
 * any ready-made node (certificates pass their own protected image).
 * Arrow keys and the previous/next buttons move through the list; Esc closes.
 * `actions(item)` renders extra controls under the caption (e.g. "Add to quote").
 */
export default function Lightbox({ items, index, onIndex, onClose, label, actions }) {
  const open = index !== null && index >= 0;
  const item = open ? items[index] : null;
  const go = (d) => onIndex((index + d + items.length) % items.length);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, items.length, onIndex]);

  return (
    <Dialog open={open} onClose={onClose} label={label}>
      {item && (
        <div className={styles.viewer}>
          <div className={styles.stage}>
            {item.slot ? (
              <Photo
                slot={item.slot}
                sizes="(max-width: 640px) 100vw, 1040px"
                className={styles.photo}
                // Never more than one and a half times the file's own size: the brochure
                // photographs are small and blur when blown up to the full viewer.
                style={{ maxHeight: `min(68dvh, ${Math.round(photo(item.slot).img.h * 1.5)}px)` }}
              />
            ) : (
              item.node
            )}
          </div>
          <div className={styles.bar}>
            <div className={styles.caption} aria-live="polite">
              <p className={styles.count}>
                {index + 1} / {items.length}
              </p>
              <h2 className={styles.title}>{item.title}</h2>
              {item.text && <p className={styles.text}>{item.text}</p>}
              {actions?.(item)}
            </div>
            {items.length > 1 && (
              <div className={styles.nav}>
                <button type="button" className={styles.navBtn} onClick={() => go(-1)}>
                  <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
                  <span className="visually-hidden">Previous</span>
                </button>
                <button type="button" className={styles.navBtn} onClick={() => go(1)}>
                  <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </Dialog>
  );
}
