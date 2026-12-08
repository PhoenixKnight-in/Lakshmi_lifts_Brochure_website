import styles from './DesignSwatch.module.css';

/* Line drawings of each part, in a 300 × 200 box, drawn over the material sample. */
const glyphs = {
  cabins: (
    <>
      <path d="M60 30h180v140H60z" />
      <path d="M60 30l40 30h100l40-30M100 60v110M200 60v110M60 170l40-0M240 170h-40" />
      <path d="M110 120h80" />
    </>
  ),
  'auto-doors': (
    <>
      <path d="M90 20h120v170H90z" />
      <path d="M150 20v170" />
      <path d="M80 20h140" />
    </>
  ),
  'manual-doors': (
    <>
      <path d="M90 20h120v170H90z" />
      <path d="M90 20l30 170M120 20l30 170M150 20l30 170M180 20l30 170M210 20l-30 170M180 20l-30 170M150 20l-30 170M120 20l-30 170" />
    </>
  ),
  panels: (
    <>
      <rect x="120" y="20" width="60" height="165" rx="6" />
      <rect x="134" y="34" width="32" height="18" />
      <circle cx="150" cy="78" r="8" />
      <circle cx="150" cy="104" r="8" />
      <circle cx="150" cy="130" r="8" />
      <circle cx="150" cy="156" r="8" />
    </>
  ),
  controllers: (
    <>
      <rect x="95" y="20" width="110" height="165" />
      <path d="M150 20v165M110 45h25M110 60h25M165 45h25" />
      <circle cx="140" cy="110" r="3" />
      <circle cx="160" cy="110" r="3" />
    </>
  ),
  ceilings: (
    <>
      <path d="M40 40h220v120H40z" />
      <path d="M113 40v120M187 40v120M40 100h220" />
      <circle cx="76" cy="70" r="6" />
      <circle cx="150" cy="70" r="6" />
      <circle cx="224" cy="70" r="6" />
      <circle cx="76" cy="130" r="6" />
      <circle cx="150" cy="130" r="6" />
      <circle cx="224" cy="130" r="6" />
    </>
  ),
};

/**
 * Drawn sample for a design option that has no photograph yet: the material colour with
 * a line drawing of the part. `kind` is the material, `group` the design group.
 */
export default function DesignSwatch({ kind = 'steel', group, className = '' }) {
  const key = kind.replace(/-(\w)/g, (_, c) => c.toUpperCase());
  const dark = kind === 'forest' || kind === 'coral' || kind === 'wood';
  return (
    <span
      className={`${styles.swatch} ${styles[key] ?? ''} ${dark ? styles.onDark : ''} ${className}`}
      aria-hidden="true"
    >
      {group && glyphs[group] && (
        <svg viewBox="0 0 300 200" className={styles.glyph} preserveAspectRatio="xMidYMid meet">
          {glyphs[group]}
          {kind === 'steel-glass' && (
            <path className={styles.glass} d="M114 40h12v120h-12zM174 40h12v120h-12z" />
          )}
        </svg>
      )}
      <span className={styles.tag}>Drawn sample</span>
    </span>
  );
}
