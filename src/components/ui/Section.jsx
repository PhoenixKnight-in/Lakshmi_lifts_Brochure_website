import PourText from './PourText.jsx';
import styles from './Section.module.css';

/**
 * A page section. `tone`: page | alt | dark. `floor` is the section's directory code
 * (e.g. "G.02"), shown as the floor marker beside the heading.
 */
export default function Section({
  id,
  tone = 'page',
  className = '',
  children,
  labelledBy,
  ...rest
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${styles.section} ${styles[tone]} ${tone === 'dark' ? 'on-dark' : ''} ${className}`}
      {...rest}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}

/** Section heading block: floor marker, h2 with optional quiet run-on, optional lead and action. */
export function SectionHead({ id, floor, title, runOn, lead, action, align = 'split' }) {
  return (
    <header
      className={`${styles.head} ${align === 'split' ? styles.headSplit : styles.headStack}`}
      data-floor={floor}
    >
      <div className={styles.titleCol}>
        {floor && (
          <p className={styles.floor} aria-hidden="true">
            <span className={styles.floorCode}>{floor}</span>
          </p>
        )}
        <h2 id={id}>
          <PourText>{title}</PourText>
          {runOn && (
            <>
              {' '}
              <PourText className="run-on">{runOn}</PourText>
            </>
          )}
        </h2>
      </div>
      {(lead || action) && (
        <div className={styles.aside}>
          {lead && <p className="lead">{lead}</p>}
          {action}
        </div>
      )}
    </header>
  );
}
