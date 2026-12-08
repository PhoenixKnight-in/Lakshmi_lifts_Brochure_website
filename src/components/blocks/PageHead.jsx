import { useLocation } from 'react-router';
import { floorFor } from '../../config/floors.js';
import Breadcrumbs from '../ui/Breadcrumbs.jsx';
import styles from './PageHead.module.css';

/**
 * Interior page heading: optional breadcrumb trail, floor plate, h1, lead.
 * Used by every page except home.
 */
export default function PageHead({ title, lead, children, floorCode, crumbs }) {
  const { pathname } = useLocation();
  const floor = floorFor(pathname);
  return (
    <header className={styles.head}>
      <div className={`wrap ${styles.inner}`}>
        {crumbs && <Breadcrumbs items={crumbs} />}
        <p className={styles.floor}>
          <span className={styles.code}>{floorCode ?? floor.code}</span>
          <span>{floor.label}</span>
        </p>
        <h1 className={styles.title}>{title}</h1>
        {lead && <p className={`lead ${styles.lead}`}>{lead}</p>}
        {children}
      </div>
    </header>
  );
}
