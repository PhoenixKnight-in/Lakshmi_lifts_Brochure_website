import styles from './SpecTable.module.css';

// Engineering convention: millimetres and kilograms without thousands separators.
const cell = (v) => String(v);

/**
 * Engineering table. On narrow screens it scrolls inside its own focusable region,
 * with the first column held in place so each row keeps its label.
 * `highlight` is the index of the row drawn beside the table.
 */
export default function SpecTable({ caption, columns, rows, highlight }) {
  return (
    // A scrolling region must be focusable so keyboard users can scroll it (WCAG 2.1.1).
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className={styles.scroller} role="region" aria-label={caption} tabIndex={0}>
      <table className={styles.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i === highlight ? styles.highlight : undefined}>
              {r.map((v, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    {cell(v)}
                  </th>
                ) : (
                  <td key={j}>{cell(v)}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
