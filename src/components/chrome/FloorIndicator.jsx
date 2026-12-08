import { ChevronUp, ChevronDown } from 'lucide-react';
import { useLocation } from 'react-router';
import { floorFor } from '../../config/floors.js';
import styles from './FloorIndicator.module.css';

/**
 * The hall position indicator: the current floor's code with the last travel direction.
 * Pass 3 animates the numerals between floors; here it shows the floor for the route.
 */
export default function FloorIndicator({ direction = 'none' }) {
  const { pathname } = useLocation();
  const floor = floorFor(pathname);
  return (
    <div className={styles.indicator} role="status" aria-live="polite">
      <span className="visually-hidden">
        Floor {floor.code}, {floor.label}
      </span>
      <span className={styles.arrows} aria-hidden="true">
        <ChevronUp size={12} strokeWidth={2} className={direction === 'up' ? styles.lit : ''} />
        <ChevronDown size={12} strokeWidth={2} className={direction === 'down' ? styles.lit : ''} />
      </span>
      <span className={styles.code} aria-hidden="true" data-floor-code>
        {floor.code}
      </span>
      <span className={styles.label} aria-hidden="true">
        {floor.label}
      </span>
    </div>
  );
}
