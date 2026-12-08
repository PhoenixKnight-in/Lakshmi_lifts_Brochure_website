import { useParams } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Button from '../../components/ui/Button.jsx';
import SpecTable from '../../components/ui/SpecTable.jsx';
import Faq from '../../components/ui/Faq.jsx';
import Card from '../../components/ui/Card.jsx';
import Demo from '../../components/ui/Demo.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import ShaftDrawing from '../../components/blocks/ShaftDrawing.jsx';
import ProductGallery from '../../components/blocks/ProductGallery.jsx';
import CallbackDialog from '../../components/blocks/CallbackDialog.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import NotFound from '../not-found/NotFound.jsx';
import { elevators, elevatorBySlug, driveInfo } from '../../data/elevators.js';
import { faqs } from '../../data/faqs.js';
import { breadcrumbLd } from '../../lib/seo.js';
import head from '../../components/blocks/PageHead.module.css';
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
    { name: 'Products', path: '/elevators' },
    { name: e.name, path: `/elevators/${e.slug}` },
  ];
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

      {/* Product top: photographs beside the name, specification and the two actions */}
      <header className={styles.top}>
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <div className={styles.product}>
            <ProductGallery slots={e.gallery} label={`${e.name}: photographs`} />
            <div className={styles.info}>
              <p className={head.floor}>
                <span className={head.code}>{e.code}</span>
                <span>Products</span>
              </p>
              <h1 className={styles.title}>{e.name}</h1>
              <p className={`lead ${styles.lead}`}>{e.summary}</p>
              <Demo when={e.summarySpecs.demo}>
                <table className={styles.specs}>
                  <caption className={styles.specsTitle}>Specification</caption>
                  <tbody>
                    {e.summarySpecs.rows.map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row">{k}</th>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Demo>
              <div className={styles.actions}>
                <Button to={`/quote?type=${e.slug}`} icon={ArrowRight}>
                  Send an inquiry
                </Button>
                <CallbackDialog product={e.name} />
              </div>
              <TextLink to="/credits" className={styles.credit}>
                Photograph credits
              </TextLink>
            </div>
          </div>
        </div>
      </header>

      {/* Where it is used and what comes with it */}
      <Section id="overview" labelledBy="overview-title">
        <div className={styles.split}>
          <div className={styles.overviewBody}>
            <SectionHead id="overview-title" floor={n(1)} title="Where it is used" align="stack" />
            <p className={styles.intro}>{e.intro}</p>
            <ul role="list" className={styles.uses}>
              {e.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
          <ul role="list" className={styles.features}>
            {e.features.map((f) => (
              <li key={f.title} className={styles.feature}>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Sizes: the shaft drawing beside the spec table */}
      <Section id="sizes" tone="alt" labelledBy="sizes-title">
        <SectionHead
          id="sizes-title"
          floor={n(2)}
          title="Sizes and the shaft each one needs"
          lead="Typical sizes. The highlighted row is drawn here; we confirm every dimension at the site survey."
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
      <Section id="drives" labelledBy="drives-title">
        <div className={styles.split}>
          <SectionHead
            id="drives-title"
            floor={n(3)}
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

      {/* Questions */}
      <Section id="questions" tone="alt" labelledBy="faq-title">
        <div className={styles.split}>
          <SectionHead id="faq-title" floor={n(4)} title="Questions we are asked" align="stack" />
          <Faq items={questions} />
        </div>
      </Section>

      {/* Other lifts */}
      <Section id="other-lifts" labelledBy="others-title">
        <SectionHead id="others-title" floor={n(5)} title="Other lifts we build" />
        <ul role="list" className={styles.others}>
          {others.map((o) => (
            <li key={o.slug}>
              <Card
                to={`/elevators/${o.slug}`}
                photo={o.photo}
                sizes="(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 20vw"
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
