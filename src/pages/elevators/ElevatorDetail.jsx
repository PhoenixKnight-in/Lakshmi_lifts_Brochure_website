import { useParams } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Button from '../../components/ui/Button.jsx';
import Photo from '../../components/ui/Photo.jsx';
import SpecTable from '../../components/ui/SpecTable.jsx';
import Faq from '../../components/ui/Faq.jsx';
import Card from '../../components/ui/Card.jsx';
import Demo from '../../components/ui/Demo.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import ShaftDrawing from '../../components/blocks/ShaftDrawing.jsx';
import Gallery from '../../components/blocks/Gallery.jsx';
import DesignSwatch from '../../components/blocks/DesignSwatch.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import NotFound from '../not-found/NotFound.jsx';
import { elevators, elevatorBySlug, driveInfo } from '../../data/elevators.js';
import { designs } from '../../data/designs.js';
import { faqs } from '../../data/faqs.js';
import { breadcrumbLd } from '../../lib/seo.js';
import styles from './ElevatorDetail.module.css';

/** Index of the spec row the drawing shows, matched on its shaft size. */
const drawnRow = (specs) => {
  const { shaftW, shaftD } = specs.drawing;
  const key = `${shaftW} × ${shaftD}`;
  return specs.rows.findIndex((r) => r.includes(key));
};

export default function ElevatorDetail() {
  const { slug } = useParams();
  const e = elevatorBySlug(slug);
  if (!e) return <NotFound />;

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Elevators', path: '/elevators' },
    { name: e.name, path: `/elevators/${e.slug}` },
  ];
  const picks = e.designs.map((id) => designs.find((d) => d.id === id)).filter(Boolean);
  const questions = [...(faqs[e.slug] ?? []), ...faqs.general];
  const others = elevators.filter((o) => o.slug !== e.slug);
  const row = drawnRow(e.specs);
  const n = (x) => `${e.code}.0${x}`;

  return (
    <>
      <Seo
        title={`${e.name} in Coimbatore`}
        description={`${e.summary} Designed, built, installed and serviced by Lakshmi Lifts.`}
        jsonLd={breadcrumbLd(crumbs)}
      />
      <PageHead crumbs={crumbs} floorCode={e.code} title={e.name} lead={e.summary}>
        <div className={styles.headActions}>
          <Button to={`/quote?type=${e.slug}`} icon={ArrowRight}>
            Request a quote
          </Button>
          <Button href="#sizes" variant="secondary">
            See sizes
          </Button>
        </div>
      </PageHead>

      {/* Overview: photograph, intro, key figures */}
      <Section id="overview" labelledBy="overview-title">
        <div className={styles.overview}>
          <Photo
            slot={e.photo}
            priority
            sizes="(max-width: 900px) 100vw, 58vw"
            className={styles.heroPhoto}
          />
          <div className={styles.overviewBody}>
            <SectionHead id="overview-title" floor={n(1)} title="Where it is used" align="stack" />
            <p className={styles.intro}>{e.intro}</p>
            <ul role="list" className={styles.uses}>
              {e.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
            <dl className={styles.keyFacts}>
              <div>
                <dt>Capacity</dt>
                <dd>{e.capacity}</dd>
              </div>
              <div>
                <dt>Speed</dt>
                <dd>{e.speed}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      {/* Features */}
      <Section id="features" tone="alt" labelledBy="features-title">
        <SectionHead id="features-title" floor={n(2)} title="What comes with every one" />
        <ul role="list" className={styles.features}>
          {e.features.map((f) => (
            <li key={f.title} className={styles.feature}>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Sizes: the shaft drawing beside the spec table */}
      <Section id="sizes" labelledBy="sizes-title">
        <SectionHead
          id="sizes-title"
          floor={n(3)}
          title="Sizes and the shaft each one needs"
          lead="Typical sizes. The highlighted row is drawn below; we confirm every dimension at the site survey."
        />
        <Demo className={styles.sizes}>
          <ShaftDrawing {...e.specs.drawing} title={`${e.name}: shaft plan`} />
          <SpecTable
            caption={`${e.name}: typical sizes`}
            columns={e.specs.columns}
            rows={e.specs.rows}
            highlight={row}
          />
        </Demo>
      </Section>

      {/* Drives */}
      <Section id="drives" tone="alt" labelledBy="drives-title">
        <div className={styles.split}>
          <SectionHead
            id="drives-title"
            floor={n(4)}
            title="Drives we fit"
            lead="The drive decides how the lift rides, what it costs to run and whether it needs a machine room."
            align="stack"
          />
          <dl className={styles.drives}>
            {e.drives.map((d) => (
              <div key={d} className={styles.drive}>
                <dt>{d}</dt>
                <dd>{driveInfo[d]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Photographs */}
      <Section id="photos" labelledBy="photos-title">
        <SectionHead
          id="photos-title"
          floor={n(5)}
          title="Doors, cars and machinery"
          lead="Reference photographs while our own project photographs are prepared."
          action={<TextLink to="/credits">Photo credits</TextLink>}
        />
        <Gallery slots={e.gallery} label={`${e.name}: photographs`} />
      </Section>

      {/* Finishes */}
      <Section id="finishes" tone="alt" labelledBy="finishes-title">
        <SectionHead
          id="finishes-title"
          floor={n(6)}
          title="Finishes often chosen for this lift"
          action={<TextLink to="/designs">All design options</TextLink>}
        />
        <ul role="list" className={styles.finishes}>
          {picks.map((d) => (
            <li key={d.id}>
              {d.photo ? (
                <Card
                  to={`/designs#${d.id}`}
                  photo={d.photo}
                  sizes="(max-width: 900px) 50vw, 22vw"
                  title={d.name}
                  text={d.text}
                />
              ) : (
                <div className={styles.swatchCard}>
                  <DesignSwatch kind={d.swatch} group={d.group} />
                  <h3 className={styles.swatchTitle}>{d.name}</h3>
                  <p className={styles.swatchText}>{d.text}</p>
                  <TextLink to={`/designs#${d.id}`}>View option</TextLink>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Section>

      {/* Questions */}
      <Section id="questions" labelledBy="faq-title">
        <div className={styles.split}>
          <SectionHead id="faq-title" floor={n(7)} title="Questions we are asked" align="stack" />
          <Faq items={questions} />
        </div>
      </Section>

      {/* Other lifts */}
      <Section id="other-lifts" tone="alt" labelledBy="others-title">
        <SectionHead id="others-title" floor={n(8)} title="Other lifts we build" />
        <ul role="list" className={styles.others}>
          {others.map((o) => (
            <li key={o.slug}>
              <Card
                to={`/elevators/${o.slug}`}
                photo={o.photo}
                meta={[o.code, o.capacity]}
                title={o.name}
              />
            </li>
          ))}
        </ul>
      </Section>

      <QuoteCta
        title={`Planning a ${e.short.toLowerCase()} lift?`}
        runOn="Send us the shaft size or the floor plan"
        to={`/quote?type=${e.slug}`}
        whatsappText={`Hello Lakshmi Lifts, I would like a quotation for a ${e.short.toLowerCase()} lift.`}
      />
    </>
  );
}
