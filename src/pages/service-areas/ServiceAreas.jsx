import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Demo from '../../components/ui/Demo.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import CoverageMap from '../../components/blocks/CoverageMap.jsx';
import Offices from '../../components/blocks/Offices.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { locations } from '../../data/locations.js';
import { site } from '../../config/site.js';
import styles from './ServiceAreas.module.css';

export default function ServiceAreas() {
  const towns = [...locations].sort((a, b) => a.km - b.km);
  return (
    <>
      <Seo
        title="Service areas"
        description="Lift installation, maintenance and breakdown service in Coimbatore, Tiruppur, Pollachi, Mettupalayam, Erode, Salem, Karur and the Nilgiris."
      />
      <PageHead
        title={`From ${site.city} across western ${site.region}`}
        lead="Technicians based in Coimbatore and Tiruppur install and service lifts across the region. Breakdown times depend on distance; each town below shows what to expect."
      />

      <Section id="map" labelledBy="map-title">
        <div className={styles.layout}>
          <div className={styles.mapCol}>
            <h2 id="map-title" className="visually-hidden">
              Towns we serve
            </h2>
            <CoverageMap />
          </div>
          <Demo as="ol" role="list" className={styles.towns}>
            {towns.map((l) => (
              <li key={l.id} className={styles.town}>
                <div className={styles.townHead}>
                  <h3 className={styles.townName}>{l.name}</h3>
                  <span className={styles.km}>{l.km === 0 ? 'Works' : `${l.km} km`}</span>
                </div>
                <p className={styles.note}>{l.note}</p>
              </li>
            ))}
          </Demo>
        </div>
      </Section>

      <Section id="offices" tone="alt" labelledBy="offices-title">
        <SectionHead
          id="offices-title"
          floor="6.01"
          title="Our offices"
          action={<TextLink to="/contact">All contact details</TextLink>}
        />
        <Offices />
      </Section>

      <QuoteCta
        title="Building outside these towns?"
        runOn="Ask us; we travel for new installations across Tamil Nadu"
      />
    </>
  );
}
