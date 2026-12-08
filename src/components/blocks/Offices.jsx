import { MapPin } from 'lucide-react';
import Demo from '../ui/Demo.jsx';
import { site } from '../../config/site.js';
import styles from './Offices.module.css';

/** Office cards with address and a directions link (opens Google Maps). */
export default function Offices() {
  return (
    <Demo as="ul" role="list" className={styles.offices}>
      {site.offices.map((o) => (
        <li key={o.id} className={styles.office}>
          <h3 className={styles.name}>{o.label}</h3>
          <address className={styles.address}>
            {o.street}
            <br />
            {o.district}, {o.city}
          </address>
          <a href={o.mapsUrl} target="_blank" rel="noreferrer" className={styles.directions}>
            <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
            Directions<span className="visually-hidden"> to {o.label}</span>
          </a>
        </li>
      ))}
    </Demo>
  );
}
