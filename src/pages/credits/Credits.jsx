import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import { credits } from '../../data/credits.js';
import styles from './Credits.module.css';

export default function Credits() {
  return (
    <>
      <Seo
        title="Photograph credits"
        description="Credits and licences for the photographs used on this website."
      />
      <PageHead
        title="Photograph credits"
        lead="Photographs on this site are licensed from Wikimedia Commons and are shown in place of our own project photographs, which are being prepared."
      />
      <div className={`wrap ${styles.body}`}>
        <ul role="list" className={styles.list}>
          {credits.map((c) => (
            <li key={c.slot} className={styles.item}>
              <span className={styles.title}>{c.title}</span>
              <p className={styles.meta}>
                {c.by}, <a href={c.licenceUrl}>{c.licence}</a>, <a href={c.page}>source</a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
