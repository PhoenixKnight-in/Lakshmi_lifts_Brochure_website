import { photoCredits } from '../../data/photo-credits.js';
import styles from './PhotoCredit.module.css';

/**
 * The attribution a credited photograph's licence asks for (title, author, licence, with links),
 * as one line under the photo. Renders nothing for photos that need no credit.
 * `as` is the element: `figcaption` inside a <figure>, `p` elsewhere.
 */
export default function PhotoCredit({ slot, as: Tag = 'p', className = '' }) {
  const source = photoCredits.find((p) => p.slot === slot);
  if (!source) return null;
  return (
    <Tag className={`${styles.credit} ${className}`}>
      Photo:{' '}
      <a href={source.url} target="_blank" rel="noreferrer">
        {source.title}
      </a>{' '}
      by {source.author},{' '}
      <a
        href={source.licenseUrl}
        target="_blank"
        rel="license noreferrer"
        className={styles.license}
      >
        {source.license}
      </a>
    </Tag>
  );
}
