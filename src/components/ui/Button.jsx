import { Link } from 'react-router';
import styles from './Button.module.css';

/**
 * One button family. `variant`: primary (coral fill) | secondary (hairline) | inverse (on dark).
 * Renders a router Link for internal `to`, an <a> for `href`, otherwise a <button>.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size,
  icon: Icon,
  children,
  className = '',
  ...rest
}) {
  const cls = [styles.btn, styles[variant], size === 'small' && styles.small, className]
    .filter(Boolean)
    .join(' ');
  const inner = (
    <>
      <span>{children}</span>
      {Icon && <Icon size={18} strokeWidth={1.5} aria-hidden="true" className={styles.icon} />}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} viewTransition {...rest}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  return (
    <button type="button" className={cls} {...rest}>
      {inner}
    </button>
  );
}
