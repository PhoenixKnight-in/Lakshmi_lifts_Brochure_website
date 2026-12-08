import { Link } from 'react-router';
import { site } from '../../config/site.js';
import styles from './Logo.module.css';

/** Wordmark + door-leaf mark. Placeholder identity until the client supplies a logo file. */
export default function Logo({ inverse = false }) {
  return (
    <Link
      to="/"
      className={`${styles.logo} ${inverse ? styles.inverse : ''}`}
      viewTransition
      aria-label={`${site.name}, home`}
    >
      <svg className={styles.mark} viewBox="0 0 28 32" width="28" height="32" aria-hidden="true">
        <rect
          x="0.75"
          y="0.75"
          width="26.5"
          height="30.5"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect x="5" y="7" width="8.25" height="20.5" fill="currentColor" />
        <rect x="14.75" y="7" width="8.25" height="20.5" fill="currentColor" />
        <path d="M11 3.5h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className={styles.word}>{site.name}</span>
    </Link>
  );
}
