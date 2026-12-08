import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import styles from './TextLink.module.css';

/** The one link style outside running text: label + arrow, underline draws on hover. */
export default function TextLink({ to, href, children, className = '', ...rest }) {
  const cls = `${styles.link} ${className}`;
  const inner = (
    <>
      <span className={styles.label}>{children}</span>
      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" className={styles.arrow} />
    </>
  );
  return to ? (
    <Link to={to} className={cls} viewTransition {...rest}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls} {...rest}>
      {inner}
    </a>
  );
}
