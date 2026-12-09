import Photo from '../ui/Photo.jsx';
import styles from './TileMosaic.module.css';

/**
 * Four brochure photographs as a 2 × 2 grid of square tiles with narrow joints, the way the
 * client's brochure lays out its finishes and components. The brochure's pictures are small, so
 * each one is shown at about its own size instead of one picture stretched across the frame.
 * `sizes` describes one tile, not the whole grid.
 */
export default function TileMosaic({ slots, sizes, className = '', decorative = false }) {
  return (
    <div className={`${styles.mosaic} ${className}`}>
      {slots.map((slot) => (
        <Photo
          key={slot}
          slot={slot}
          sizes={sizes}
          className={styles.tile}
          alt={decorative ? '' : undefined}
        />
      ))}
    </div>
  );
}
