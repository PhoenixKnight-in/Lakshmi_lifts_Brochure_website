import { useId } from 'react';
import styles from './ShaftDrawing.module.css';

const fmt = { format: (v) => String(v) };
const WALL = 150;

/** A horizontal or vertical dimension line with end ticks and a centred label. */
function Dim({ x1, y1, x2, y2, label, size, side = 'before' }) {
  const vertical = x1 === x2;
  const t = size * 0.35;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g className={styles.dim}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} vectorEffect="non-scaling-stroke" />
      {vertical ? (
        <>
          <line x1={x1 - t} y1={y1 + t} x2={x1 + t} y2={y1 - t} vectorEffect="non-scaling-stroke" />
          <line x1={x2 - t} y1={y2 + t} x2={x2 + t} y2={y2 - t} vectorEffect="non-scaling-stroke" />
          <text
            x={mx + (side === 'before' ? -size * 0.6 : size * 0.6)}
            y={my}
            fontSize={size}
            transform={`rotate(-90 ${mx + (side === 'before' ? -size * 0.6 : size * 0.6)} ${my})`}
            textAnchor="middle"
          >
            {label}
          </text>
        </>
      ) : (
        <>
          <line x1={x1 - t} y1={y1 + t} x2={x1 + t} y2={y1 - t} vectorEffect="non-scaling-stroke" />
          <line x1={x2 - t} y1={y2 + t} x2={x2 + t} y2={y2 - t} vectorEffect="non-scaling-stroke" />
          <text
            x={mx}
            y={my + (side === 'before' ? -size * 0.5 : size * 1.2)}
            fontSize={size}
            textAnchor="middle"
          >
            {label}
          </text>
        </>
      )}
    </g>
  );
}

/**
 * Plan view of a lift shaft drawn from spec data (millimetres): shaft walls, car, guide rails,
 * landing doors and dimension lines. Scales to its container; labels stay legible.
 */
export default function ShaftDrawing({ shaftW, shaftD, carW, carD, doorW, title }) {
  const uid = useId();
  const pad = Math.max(shaftW, shaftD) * 0.28;
  const size = Math.max(shaftW, shaftD) / 19;
  const vb = [-WALL - pad, -WALL - pad, shaftW + 2 * (WALL + pad), shaftD + 2 * (WALL + pad)];

  // Car sits forward in the shaft, door side at the bottom of the drawing.
  const sill = 120;
  const carX = (shaftW - carW) / 2;
  const carY = shaftD - sill - carD;
  const doorX = (shaftW - doorW) / 2;
  const railW = Math.min(90, (shaftW - carW) / 4);
  const railY = carY + carD / 2 - 60;
  const off = WALL + pad * 0.45;

  return (
    <figure className={styles.figure}>
      <svg
        viewBox={vb.join(' ')}
        className={styles.svg}
        role="img"
        aria-labelledby={`${uid}-t ${uid}-d`}
      >
        <title id={`${uid}-t`}>{title}</title>
        <desc id={`${uid}-d`}>
          Plan view. Shaft {fmt.format(shaftW)} by {fmt.format(shaftD)} millimetres, car{' '}
          {fmt.format(carW)} by {fmt.format(carD)} millimetres, door opening {fmt.format(doorW)}{' '}
          millimetres.
        </desc>
        <defs>
          <pattern
            id={`${uid}-hatch`}
            width={size * 0.5}
            height={size * 0.5}
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2={size * 0.5} className={styles.hatchLine} />
          </pattern>
        </defs>

        {/* Walls: outer band minus the shaft, with the door opening cut into the front wall */}
        <path
          className={styles.wall}
          fill={`url(#${uid}-hatch)`}
          fillRule="evenodd"
          d={`M${-WALL} ${-WALL}H${shaftW + WALL}V${shaftD + WALL}H${doorX + doorW}V${shaftD}H${shaftW}V0H0V${shaftD}H${doorX}V${shaftD + WALL}H${-WALL}Z`}
        />
        <rect x="0" y="0" width={shaftW} height={shaftD} className={styles.shaft} />

        {/* Guide rails either side of the car */}
        <rect x={carX - railW - 20} y={railY} width={railW} height="120" className={styles.rail} />
        <rect x={carX + carW + 20} y={railY} width={railW} height="120" className={styles.rail} />

        {/* Car */}
        <rect x={carX} y={carY} width={carW} height={carD} className={styles.car} />
        {/* Door leaves on the sill */}
        <rect
          x={doorX}
          y={shaftD - sill + 20}
          width={doorW / 2}
          height="36"
          className={styles.leaf}
        />
        <rect
          x={doorX + doorW / 2}
          y={shaftD - sill + 20}
          width={doorW / 2}
          height="36"
          className={styles.leaf}
        />

        <Dim
          x1={0}
          y1={-off}
          x2={shaftW}
          y2={-off}
          size={size}
          label={`${fmt.format(shaftW)} shaft`}
        />
        <Dim
          x1={shaftW + off}
          y1={0}
          x2={shaftW + off}
          y2={shaftD}
          size={size}
          side="after"
          label={`${fmt.format(shaftD)} shaft`}
        />
        <Dim
          x1={carX}
          y1={carY + carD * 0.38}
          x2={carX + carW}
          y2={carY + carD * 0.38}
          size={size}
          label={`${fmt.format(carW)} car`}
        />
        <Dim
          x1={carX + carW * 0.22}
          y1={carY}
          x2={carX + carW * 0.22}
          y2={carY + carD}
          size={size}
          side="after"
          label={`${fmt.format(carD)}`}
        />
        <Dim
          x1={doorX}
          y1={shaftD + off}
          x2={doorX + doorW}
          y2={shaftD + off}
          size={size}
          side="after"
          label={`${fmt.format(doorW)} door`}
        />
      </svg>
      <figcaption className={styles.caption}>
        Plan view, millimetres. Landing door at the bottom
      </figcaption>
    </figure>
  );
}
