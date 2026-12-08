import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Photo from '../ui/Photo.jsx';
import { site } from '../../config/site.js';
import { heroSlides } from '../../data/hero-slides.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import styles from './HeroSlider.module.css';

const INTERVAL = 6000;
const numFmt = new Intl.NumberFormat('en-IN');

/**
 * Home page slider: four full-width slides that cross-fade (opacity only).
 * - Advances every 6s; pauses while hovered or focused, and with the pause button (WCAG 2.2.2).
 * - Never autoplays under prefers-reduced-motion; the visitor can still press play.
 * - Hidden slides are inert, so only the visible slide's links can be reached.
 * - The first slide's title is the page's h1.
 */
export default function HeroSlider() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null); // null = default (play unless reduced motion)
  const [held, setHeld] = useState({ hover: false, focus: false });
  const playing = choice ?? !reduced;
  const running = playing && !held.hover && !held.focus;
  const count = heroSlides.length;
  const go = (i) => setIndex((i + count) % count);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearTimeout(t);
  }, [running, index, count]);

  return (
    <section
      className={styles.slider}
      aria-roledescription="carousel"
      aria-label={`${site.name}: highlights`}
      onPointerEnter={() => setHeld((h) => ({ ...h, hover: true }))}
      onPointerLeave={() => setHeld((h) => ({ ...h, hover: false }))}
      onFocus={() => setHeld((h) => ({ ...h, focus: true }))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHeld((h) => ({ ...h, focus: false }));
      }}
    >
      <div className={styles.slides} aria-live={running ? 'off' : 'polite'}>
        {heroSlides.map((s, i) => {
          const Title = i === 0 ? 'h1' : 'h2';
          const on = i === index;
          return (
            <div
              key={s.id}
              className={`${styles.slide} ${on ? styles.on : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={on ? undefined : true}
              inert={on ? undefined : true}
            >
              <Photo
                slot={s.photo}
                priority={i === 0}
                sizes="100vw"
                alt=""
                className={styles.photo}
              />
              <div className={styles.scrim} aria-hidden="true" />
              <div className={`wrap ${styles.copy} on-dark`}>
                <p className={styles.eyebrow}>{s.eyebrow}</p>
                <Title id={i === 0 ? 'hero-title' : undefined} className={styles.title}>
                  {s.title}
                </Title>
                <p className={styles.text}>{s.text}</p>
                <div className={styles.actions}>
                  <Button to="/contact" icon={ArrowRight}>
                    Contact us
                  </Button>
                  <Button to={s.link.to} variant="inverse">
                    {s.link.label}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={`wrap ${styles.bar} on-dark`}>
        <ul role="list" className={styles.figures} aria-label={`${site.name} in figures`}>
          {site.stats.map((s) => (
            <li key={s.id}>
              <span className={styles.figure}>
                {numFmt.format(s.value)}
                {s.suffix}
              </span>{' '}
              {s.label}
            </li>
          ))}
        </ul>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.control}
            onClick={() => setChoice(!playing)}
            aria-label={playing ? 'Pause the slides' : 'Play the slides'}
          >
            {playing ? (
              <Pause size={16} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Play size={16} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className={`${styles.control} ${styles.step}`}
            onClick={() => go(index - 1)}
          >
            <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
            <span className="visually-hidden">Previous slide</span>
          </button>
          <ul role="list" className={styles.dots}>
            {heroSlides.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={styles.dot}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => go(i)}
                >
                  <span className="visually-hidden">
                    Show slide {i + 1}: {s.eyebrow}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className={`${styles.control} ${styles.step}`}
            onClick={() => go(index + 1)}
          >
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            <span className="visually-hidden">Next slide</span>
          </button>
        </div>
      </div>
    </section>
  );
}
