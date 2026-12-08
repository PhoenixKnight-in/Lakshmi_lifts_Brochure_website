import { Link } from 'react-router';
import styles from './Breadcrumbs.module.css';

/** Trail of links above a detail page heading. The last item is the current page. */
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol role="list" className={styles.list}>
        {items.map((it, i) =>
          i === items.length - 1 ? (
            <li key={it.path} aria-current="page" className={styles.current}>
              {it.name}
            </li>
          ) : (
            <li key={it.path}>
              <Link to={it.path} className={styles.link} viewTransition>
                {it.name}
              </Link>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}
