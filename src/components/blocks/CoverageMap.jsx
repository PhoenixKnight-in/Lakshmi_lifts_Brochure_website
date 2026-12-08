import { locations } from '../../data/locations.js';
import styles from './CoverageMap.module.css';

// Equirectangular projection around Coimbatore, good enough at this scale (~1° ≈ 110 km).
const origin = locations.find((l) => l.id === 'coimbatore');
const KM = 110;
const SCALE = 2.2; // svg units per km
const project = (l) => ({
  x: (l.lng - origin.lng) * KM * Math.cos((origin.lat * Math.PI) / 180) * SCALE,
  y: -(l.lat - origin.lat) * KM * SCALE,
});
const rings = [50, 100, 150];

/** Schematic coverage map: towns placed by coordinates, distance rings around the works. */
export default function CoverageMap() {
  const pts = locations.map((l) => ({ ...l, ...project(l) }));
  return (
    <figure className={styles.figure}>
      <svg
        viewBox="-240 -215 600 330"
        className={styles.svg}
        role="img"
        aria-label="Schematic map of the towns we serve around Coimbatore, with rings at 50, 100 and 150 kilometres from Coimbatore"
      >
        {rings.map((r) => (
          <g key={r}>
            <circle r={r * SCALE} className={styles.ring} />
            {r * SCALE <= 220 && (
              <text x={-r * SCALE} y="-6" textAnchor="middle" className={styles.ringLabel}>
                {r} km
              </text>
            )}
          </g>
        ))}
        {pts
          .filter((p) => p.id !== 'coimbatore')
          .map((p) => (
            <line key={p.id} x1="0" y1="0" x2={p.x} y2={p.y} className={styles.spoke} />
          ))}
        {pts.map((p) => {
          const hub = p.id === 'coimbatore' || p.id === 'tiruppur';
          const left = p.id === 'ooty' || p.id === 'coimbatore';
          return (
            <g key={p.id} transform={`translate(${p.x} ${p.y})`}>
              {hub ? (
                <rect x="-6" y="-6" width="12" height="12" className={styles.hub} />
              ) : (
                <circle r="4.5" className={styles.town} />
              )}
              <text
                x={left ? -12 : 12}
                y="4"
                textAnchor={left ? 'end' : 'start'}
                className={hub ? styles.hubLabel : styles.label}
              >
                {p.name}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className={styles.caption}>
        <span>
          <span className={styles.keyHub} aria-hidden="true" /> Office
        </span>
        <span>
          <span className={styles.keyTown} aria-hidden="true" /> Town we serve
        </span>
        <span>Schematic, straight-line distances</span>
      </figcaption>
    </figure>
  );
}
