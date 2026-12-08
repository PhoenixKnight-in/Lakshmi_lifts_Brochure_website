import styles from './Field.module.css';

/**
 * Label + control + hint + error. The control is passed as a render function receiving the
 * aria wiring, so any input, select or textarea gets the same labelling.
 */
export function Field({ id, label, hint, error, required, optional, children, className = '' }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`${styles.field} ${error ? styles.invalid : ''} ${className}`}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {children({ 'aria-describedby': describedBy, required, className: styles.control })}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Radio or checkbox set as selectable tiles inside a fieldset. */
export function Choices({
  name,
  legend,
  hint,
  error,
  options,
  value,
  onChange,
  type = 'radio',
  columns = 2,
}) {
  const hintId = hint ? `f-${name}-hint` : undefined;
  const errorId = error ? `f-${name}-error` : undefined;
  return (
    <fieldset
      id={`f-${name}`}
      className={`${styles.fieldset} ${error ? styles.invalid : ''}`}
      aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
      tabIndex={-1}
    >
      <legend className={styles.label}>{legend}</legend>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      <div className={styles.choices} style={{ '--cols': columns }}>
        {options.map((o) => {
          const id = `f-${name}-${o.id}`;
          const on = type === 'radio' ? value === o.id : value?.includes(o.id);
          return (
            <label key={o.id} htmlFor={id} className={`${styles.choice} ${on ? styles.on : ''}`}>
              <input
                id={id}
                type={type}
                name={name}
                value={o.id}
                checked={Boolean(on)}
                onChange={() => onChange(o.id)}
                className={styles.choiceInput}
              />
              <span>{o.label}</span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Lists every error as a link to its field. Focused after a failed submit. */
export function ErrorSummary({ errors, labels, summaryRef, visible }) {
  const entries = Object.entries(errors);
  if (!visible || entries.length === 0) return null;
  return (
    <div
      className={styles.summary}
      ref={summaryRef}
      tabIndex={-1}
      role="alert"
      aria-labelledby="error-summary-title"
    >
      <h2 id="error-summary-title" className={styles.summaryTitle}>
        {entries.length === 1 ? 'Check one answer' : `Check ${entries.length} answers`}
      </h2>
      <ul>
        {entries.map(([name, msg]) => (
          <li key={name}>
            <a href={`#f-${name}`} className={styles.summaryLink}>
              {labels[name] ?? name}: {msg}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Hidden trap field: people never fill it, bots usually do. */
export function Honeypot({ checked, onChange }) {
  return (
    <div className={styles.trap} aria-hidden="true">
      <label htmlFor="f-botcheck">Leave this box empty</label>
      <input
        id="f-botcheck"
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        checked={checked}
        onChange={onChange}
      />
    </div>
  );
}
