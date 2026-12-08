import { Eye, Target } from 'lucide-react';
import Section, { SectionHead } from '../ui/Section.jsx';
import { purpose } from '../../data/about.js';
import styles from './VisionMission.module.css';

const icon = { size: 18, strokeWidth: 1.5, 'aria-hidden': true };

/**
 * The client's vision and mission, in two panels. Placed just before the closing contact band
 * on Home and About. `floor` is the section's directory code.
 */
export default function VisionMission({ floor }) {
  return (
    <Section id="vision-mission" tone="alt" labelledBy="purpose-title">
      <SectionHead id="purpose-title" floor={floor} title="Our vision and mission" />
      <div className={styles.panels}>
        <article className={styles.panel} aria-labelledby="vision-title">
          <h3 id="vision-title" className={styles.label}>
            <Eye {...icon} />
            Our vision
          </h3>
          <p className={styles.text}>{purpose.vision}</p>
        </article>
        <article
          className={`${styles.panel} ${styles.dark} on-dark`}
          aria-labelledby="mission-title"
        >
          <h3 id="mission-title" className={styles.label}>
            <Target {...icon} />
            Our mission
          </h3>
          <p className={styles.text}>{purpose.mission}</p>
        </article>
      </div>
    </Section>
  );
}
