import Section from '../ui/Section.jsx';
import Demo from '../ui/Demo.jsx';
import { site } from '../../config/site.js';
import styles from './Figures.module.css';

const numFmt = new Intl.NumberFormat('en-IN');

/** Dark band: the client's figures from site.js beside their quality statement. */
export default function Figures() {
  return (
    <Section
      id="figures"
      tone="dark"
      aria-label={`${site.name} in figures`}
      className={styles.band}
    >
      <div className={styles.layout}>
        <Demo as="dl" when={site.stats.some((s) => s.demo)} className={styles.figures}>
          {site.stats.map((s) => (
            <div key={s.id} className={styles.figure}>
              <dt className={styles.label}>{s.label}</dt>
              <dd className={styles.value}>
                {numFmt.format(s.value)}
                {s.suffix}
              </dd>
            </div>
          ))}
        </Demo>
        <div className={styles.promise}>
          <p className={styles.promiseTitle}>{site.promise.title}</p>
          <p className={styles.promiseText}>{site.promise.text}</p>
        </div>
      </div>
    </Section>
  );
}
