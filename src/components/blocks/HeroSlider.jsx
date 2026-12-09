import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Photo from '../ui/Photo.jsx';
import TileMosaic from './TileMosaic.jsx';
import { site } from '../../config/site.js';
import { heroSlides, heroTiles } from '../../data/hero-slides.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useIntroPlaying } from '../../hooks/useIntroPlaying.js';
import styles from './HeroSlider.module.css';

const INTERVAL = 4500;
/** Enough plain panels to fill the wall at every width (6 × 4 on desktop, 4 across on phones). */
const PANELS = Array.from({ length: 48 }, (_, i) => i);
const TILE_SIZES = '(max-width: 900px) 25vw, 17vw';

/**
 * Home landing: a wall of dark panels, like a lift lobby clad in stone. The slide's photograph
 * fills a 2 × 2 panel, brochure finishes sit in single panels beside it, and the headline is set
 * large across the plain panels on the left. Each finish panel flips on hover to a second finish
 * of the same part (pointer devices only; no rotation under reduced motion).
 *
 * Slider rules (client change round 1, user decisions 2026-12-09):
 * - Four slides cross-fade (opacity only) every 4.5s; the pause button stops it (WCAG 2.2.2).
 * - No hover pause. It pauses only while a keyboard user is on one of its links or buttons.
 * - Never autoplays under prefers-reduced-motion, nor while the splash doors are still closed.
 * - Hidden slides are inert, so only the visible slide's links can be reached.
 * - The first slide's title is the page's h1.
 */
export default function HeroSlider() {
  const reduced = useReducedMotion();
  const intro = useIntroPlaying();
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null); // null = default (play unless reduced motion)
  const [held, setHeld] = useState(false); // keyboard focus on a slider link or button
  const playing = choice ?? !reduced;
  const running = playing && !held && !intro;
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
      onFocus={(e) => setHeld(e.target.matches('a:focus-visible, button:focus-visible'))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false);
      }}
    >
      <div className={styles.wall} aria-hidden="true">
        {PANELS.map((i) => (
          <span key={i} className={styles.panel} />
        ))}
      </div>

      <div className={styles.stage}>
        {/* The large panel: each slide's photograph, cross-fading with its words */}
        <div className={styles.feature} aria-hidden="true">
          {heroSlides.map((s, i) => (
            <div key={s.id} className={`${styles.shot} ${i === index ? styles.on : ''}`}>
              {s.photos ? (
                <TileMosaic
                  slots={s.photos}
                  sizes="(max-width: 900px) 25vw, 16vw"
                  className={styles.shotMosaic}
                  decorative
                />
              ) : (
                <Photo
                  slot={s.photo}
                  priority={i === 0}
                  sizes="(max-width: 900px) 50vw, 33vw"
                  alt=""
                  className={styles.shotPhoto}
                />
              )}
            </div>
          ))}
        </div>

        {/* Single panels: a finish that turns over on hover to show another finish */}
        {heroTiles.map((t, i) => (
          <div key={t.front} className={`${styles.tile} ${styles[`t${i + 1}`]}`} aria-hidden="true">
            <div className={styles.card}>
              <Photo slot={t.front} sizes={TILE_SIZES} alt="" className={styles.face} />
              <Photo
                slot={t.back}
                sizes={TILE_SIZES}
                alt=""
                className={`${styles.face} ${styles.back}`}
              />
            </div>
          </div>
        ))}

        <div className={`${styles.copy} on-dark`}>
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
                  <p className={styles.eyebrow}>
                    <span className={styles.count} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s.eyebrow}
                  </p>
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
              );
            })}
          </div>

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
      </div>
    </section>
  );
}
