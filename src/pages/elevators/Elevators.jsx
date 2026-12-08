import { Link } from 'react-router';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Photo from '../../components/ui/Photo.jsx';
import SpecTable from '../../components/ui/SpecTable.jsx';
import Faq from '../../components/ui/Faq.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { elevators } from '../../data/elevators.js';
import { faqs } from '../../data/faqs.js';
import { breadcrumbLd } from '../../lib/seo.js';
import styles from './Elevators.module.css';

export default function Elevators() {
  return (
    <>
      <Seo
        title="Products"
        description="Home, passenger, hospital, hydraulic, goods and commercial lifts from Lakshmi Lifts, Coimbatore: what each is for, the loads and speeds, and the drives we fit."
        jsonLd={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/elevators' },
        ])}
      />
      <PageHead
        title="Six kinds of lift, each sized to its building"
        lead="Every lift we build starts from a measured shaft and the way the building is used. Choose the type closest to yours; we confirm the size at the site survey."
      />

      <Section id="types" labelledBy="types-title">
        <h2 id="types-title" className="visually-hidden">
          Lift types
        </h2>
        <ol role="list" className={styles.types}>
          {elevators.map((e, i) => (
            <li key={e.slug} className={`${styles.type} ${i % 2 ? styles.flip : ''}`}>
              <Link
                to={`/elevators/${e.slug}`}
                className={styles.photoLink}
                tabIndex={-1}
                aria-hidden="true"
                viewTransition
              >
                <Photo
                  slot={e.photo}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className={styles.photo}
                  alt=""
                />
              </Link>
              <div className={styles.typeBody}>
                <p className={styles.code}>{e.code}</p>
                <h3 className={styles.typeName}>
                  <Link to={`/elevators/${e.slug}`} className={styles.typeLink} viewTransition>
                    {e.name}
                  </Link>
                </h3>
                <p className={styles.summary}>{e.summary}</p>
                <dl className={styles.facts}>
                  <div>
                    <dt>Capacity</dt>
                    <dd>{e.capacity}</dd>
                  </div>
                  <div>
                    <dt>Speed</dt>
                    <dd>{e.speed}</dd>
                  </div>
                  <div>
                    <dt>Drives</dt>
                    <dd>{e.drives.join(', ')}</dd>
                  </div>
                </dl>
                <TextLink to={`/elevators/${e.slug}`}>Sizes and features</TextLink>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="compare" tone="alt" labelledBy="compare-title">
        <SectionHead
          id="compare-title"
          floor="2.01"
          title="Side by side"
          lead="Typical ranges. The final size, speed and drive are fixed after we measure the shaft."
        />
        <SpecTable
          caption="Lift types compared"
          columns={['Type', 'Used in', 'Capacity', 'Speed', 'Drives']}
          rows={elevators.map((e) => [
            e.name,
            e.uses.slice(0, 2).join(', '),
            e.capacity,
            e.speed,
            e.drives.join(', '),
          ])}
        />
      </Section>

      <Section id="questions" labelledBy="faq-title">
        <div className={styles.faq}>
          <SectionHead
            id="faq-title"
            floor="2.02"
            title="Before you choose"
            align="stack"
            action={<TextLink to="/contact">Ask an engineer</TextLink>}
          />
          <Faq items={faqs.general} />
        </div>
      </Section>

      <QuoteCta
        title="Not sure which lift fits?"
        runOn="Send us the floor plan and we will suggest one"
        label="Request a quote"
      />
    </>
  );
}
