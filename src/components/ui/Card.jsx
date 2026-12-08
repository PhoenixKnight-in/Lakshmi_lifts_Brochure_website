import { Link } from 'react-router';
import Photo from './Photo.jsx';
import styles from './Card.module.css';

/**
 * The one card recipe: square-cornered-feel photo (12px radius), meta line, display title,
 * optional text. The whole card is one link. `meta` is a list of short strings or nodes.
 * `feature` lays it out wide (photo beside the text) for the lead item of a list.
 */
export default function Card({
  to,
  photo,
  sizes = '(max-width: 900px) 100vw, 30vw',
  meta = [],
  title,
  text,
  heading: H = 'h3',
  ratio = 'wide',
  feature = false,
}) {
  return (
    <Link to={to} className={`${styles.card} ${feature ? styles.feature : ''}`} viewTransition>
      {photo && (
        <Photo
          slot={photo}
          sizes={sizes}
          alt=""
          className={`${styles.photo} ${ratio === 'tall' ? styles.tall : ''}`}
        />
      )}
      {meta.length > 0 && (
        <span className={styles.meta}>
          {meta.map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </span>
      )}
      <H className={styles.title}>{title}</H>
      {text && <span className={styles.text}>{text}</span>}
    </Link>
  );
}
