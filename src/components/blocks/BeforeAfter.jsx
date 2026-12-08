import { useId, useState } from 'react';
import Photo from '../ui/Photo.jsx';
import styles from './BeforeAfter.module.css';

/**
 * Before/after comparison. A native range input drives the split, so it works with
 * mouse, touch and keyboard (arrow keys, Home/End) and is announced by screen readers.
 */
export default function BeforeAfter({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  sizes = '(max-width: 900px) 100vw, 50vw',
}) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <figure className={styles.figure} style={{ '--pos': `${pos}%` }}>
      <div className={styles.stage}>
        <Photo slot={after} sizes={sizes} className={styles.after} />
        <div className={styles.beforeClip} aria-hidden="true">
          <Photo slot={before} sizes={sizes} className={styles.before} alt="" />
        </div>
        <span className={`${styles.tag} ${styles.tagBefore}`} aria-hidden="true">
          {beforeLabel}
        </span>
        <span className={`${styles.tag} ${styles.tagAfter}`} aria-hidden="true">
          {afterLabel}
        </span>
        <span className={styles.handle} aria-hidden="true">
          <span className={styles.grip} />
        </span>
        <label htmlFor={id} className="visually-hidden">
          Compare before and after: percentage of the before photograph shown
        </label>
        <input
          id={id}
          type="range"
          min="0"
          max="100"
          step="1"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className={styles.range}
          aria-valuetext={`${pos}% before, ${100 - pos}% after`}
        />
      </div>
    </figure>
  );
}
