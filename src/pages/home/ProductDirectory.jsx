import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Photo from '../../components/ui/Photo.jsx';
import { elevators } from '../../data/elevators.js';
import styles from './ProductDirectory.module.css';

/**
 * The four lift types as a building directory board: one row per floor (2A–2D).
 * Hovering or focusing a row brings its photograph forward in the large frame.
 */
export default function ProductDirectory() {
  const [active, setActive] = useState(0);
  return (
    <Section id="elevators" labelledBy="elevators-title">
      <SectionHead
        id="elevators-title"
        floor="G.02"
        title="Four kinds of lift, each drawn for the building it serves"
      />
      <div className={styles.grid}>
        <div className={styles.stage} aria-hidden="true">
          {elevators.map((e, i) => (
            <Photo
              key={e.slug}
              slot={e.photo}
              sizes="(max-width: 900px) 0px, 42vw"
              className={`${styles.photo} ${i === active ? styles.shown : ''}`}
              alt=""
            />
          ))}
          <span className={styles.stageCode}>{elevators[active].code}</span>
        </div>

        <ol role="list" className={styles.board}>
          {elevators.map((e, i) => (
            <li key={e.slug}>
              <Link
                to={`/elevators/${e.slug}`}
                className={`${styles.row} ${i === active ? styles.rowActive : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                viewTransition
              >
                <span className={styles.code}>{e.code}</span>
                <span className={styles.main}>
                  <span className={styles.name}>{e.name}</span>
                  <span className={styles.summary}>{e.summary}</span>
                </span>
                <span className={styles.capacity}>{e.capacity}</span>
                <ArrowRight
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={styles.arrow}
                />
                <Photo slot={e.photo} sizes="96px" className={styles.thumb} alt="" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
