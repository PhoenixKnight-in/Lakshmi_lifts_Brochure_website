import { ChevronUp, ChevronDown, ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Photo from '../../components/ui/Photo.jsx';
import Demo from '../../components/ui/Demo.jsx';
import { site } from '../../config/site.js';
import styles from './HomeHero.module.css';

/**
 * Lobby hero. The photograph sits inside a landing entrance — architrave, hall indicator —
 * which is the same frame the intro doors close inside (Pass 3).
 */
export default function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            Lifts designed, built and serviced in {site.city}
          </h1>
          <p className={`lead ${styles.lead}`}>
            Passenger, goods, stretcher and home lifts for apartments, mills, hospitals and houses
            across western {site.region}. One team measures your building, builds the lift and looks
            after it.
          </p>
          <div className={styles.actions}>
            <Button to="/quote" icon={ArrowRight}>
              Request a quote
            </Button>
            <Button to="/elevators" variant="secondary">
              See the elevators
            </Button>
          </div>
          <Demo as="ul" role="list" className={styles.facts} aria-label="Credentials">
            {site.credentials.slice(0, 2).map((c) => (
              <li key={c.id}>{c.name}</li>
            ))}
            <li>Site survey before every quotation</li>
          </Demo>
        </div>

        <div className={styles.entrance} aria-hidden="false">
          <div className={styles.lantern} aria-hidden="true">
            <ChevronUp size={14} strokeWidth={2} className={styles.lanternLit} />
            <span className={styles.lanternCode}>G</span>
            <ChevronDown size={14} strokeWidth={2} />
          </div>
          <div className={styles.frame}>
            <Photo
              slot="hero-lobby"
              priority
              sizes="(max-width: 900px) 100vw, 56vw"
              className={styles.photo}
            />
          </div>
          <div className={styles.sill} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
