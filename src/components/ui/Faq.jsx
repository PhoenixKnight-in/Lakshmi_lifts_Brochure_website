import { Plus } from 'lucide-react';
import styles from './Faq.module.css';

/** Questions and answers as native disclosure widgets: keyboard and screen-reader ready. */
export default function Faq({ items }) {
  return (
    <div className={styles.list}>
      {items.map((f) => (
        <details key={f.q} className={styles.item} data-demo={f.demo ? '' : undefined}>
          <summary className={styles.q}>
            <span>{f.q}</span>
            <Plus size={18} strokeWidth={1.5} aria-hidden="true" className={styles.icon} />
          </summary>
          <p className={styles.a}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
