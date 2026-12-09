import Seo from '../../components/ui/Seo.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import Card from '../../components/ui/Card.jsx';
import Photo from '../../components/ui/Photo.jsx';
import PhotoCredit from '../../components/ui/PhotoCredit.jsx';
import Demo from '../../components/ui/Demo.jsx';
import { PourScroll } from '../../components/ui/PourText.jsx';
import HeroSlider from '../../components/blocks/HeroSlider.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import Figures from '../../components/blocks/Figures.jsx';
import VisionMission from '../../components/blocks/VisionMission.jsx';
import { site } from '../../config/site.js';
import { elevators } from '../../data/elevators.js';
import { services } from '../../data/services.js';
import { story, expertise } from '../../data/about.js';
import { testimonials, clients } from '../../data/proof.js';
import { locations } from '../../data/locations.js';
import { organizationLd } from '../../lib/seo.js';
import { useRiseIn } from '../../hooks/useRiseIn.js';
import styles from './Home.module.css';

/**
 * Keyboard focus inside the stacked service chapters (desktop): scroll so the focused chapter sits
 * at its landing with the later chapters still below it, so nothing covers the focused link.
 */
function revealStackedChapter(event) {
  const list = event.currentTarget;
  const item = event.target.closest('li');
  if (!item || !window.matchMedia('(min-width: 901px)').matches) return;
  const items = [...list.children];
  const index = items.indexOf(item);
  const landing = parseFloat(getComputedStyle(item).top) || 0;
  const before = items.slice(0, index).reduce((sum, el) => sum + el.offsetHeight, 0);
  const natural = list.getBoundingClientRect().top + window.scrollY + before;
  window.scrollTo({ top: Math.floor(natural - landing), behavior: 'instant' });
}

export default function Home() {
  const [lead, ...more] = testimonials;
  const quotesRef = useRiseIn();
  return (
    <PourScroll>
      <Seo
        description="Home, passenger, hospital, hydraulic, goods and commercial lifts designed, built, installed and serviced by Lakshmi Lifts in Coimbatore and western Tamil Nadu."
        jsonLd={organizationLd()}
      />
      <HeroSlider />

      {/* G.01 Our products, directly below the slider */}
      <Section id="products" labelledBy="products-title">
        <SectionHead
          id="products-title"
          floor="G.01"
          title="Our products"
          action={<TextLink to="/elevators">Compare all products</TextLink>}
        />
        <ul role="list" className={styles.products}>
          {elevators.map((e) => (
            <li key={e.slug}>
              <Card
                to={`/elevators/${e.slug}`}
                photo={e.photo}
                sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 30vw"
                meta={[e.code, e.capacity]}
                title={e.name}
                text={e.summary}
              />
            </li>
          ))}
        </ul>
      </Section>

      {/* G.02 Introduction and credentials */}
      <Section id="introduction" tone="alt" labelledBy="intro-title">
        <div className={styles.intro}>
          <SectionHead id="intro-title" floor="G.02" title={story.title} align="stack" />
          <Photo
            slot="lobby-wood"
            sizes="(max-width: 900px) 100vw, 55vw"
            className={styles.introPhoto}
          />
          <div className={styles.introBody}>
            <p className={styles.introText}>{story.paragraphs[0]}</p>
            <Demo as="dl" className={styles.creds}>
              {site.credentials.map((c) => (
                <div key={c.id} className={styles.cred}>
                  <dt>{c.name}</dt>
                  <dd>{c.detail}</dd>
                </div>
              ))}
            </Demo>
            <TextLink to="/about">About Lakshmi Lifts</TextLink>
          </div>
        </div>
      </Section>

      <Figures />

      {/* G.03 Services */}
      <Section id="services" labelledBy="services-title">
        <div className={styles.services}>
          <div className={styles.servicesHead}>
            <SectionHead
              id="services-title"
              floor="G.03"
              title="From the first drawing to the hundredth service visit"
              align="stack"
            />
            <figure className={styles.servicesFigure}>
              <Photo
                slot="installation"
                sizes="(max-width: 900px) 100vw, 34vw"
                className={styles.servicesPhoto}
              />
              <PhotoCredit slot="installation" as="figcaption" />
            </figure>
          </div>
          <ol role="list" className={styles.serviceList} onFocus={revealStackedChapter}>
            {services.map((s, i) => (
              <li key={s.id} className={styles.service} style={{ '--i': i }}>
                <span className={styles.serviceNo}>{s.number}</span>
                <div className={styles.serviceBody}>
                  <h3>{s.name}</h3>
                  <p className={styles.serviceLine}>{s.line}</p>
                  <p className={styles.serviceItems}>{s.items.join(' · ')}</p>
                  <TextLink to={`/services#${s.id}`}>How we work</TextLink>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* G.04 Why Lakshmi Lifts: the client's "Our expertise" */}
      <Section id="why" tone="alt" labelledBy="why-title">
        <div className={styles.why}>
          <figure className={styles.whyFigure}>
            <Photo
              slot="car-top"
              sizes="(max-width: 900px) 100vw, 40vw"
              className={styles.whyPhoto}
            />
            <PhotoCredit slot="car-top" as="figcaption" />
          </figure>
          <div>
            <SectionHead id="why-title" floor="G.04" title="Our expertise" align="stack" />
            <ul role="list" className={styles.whyGrid}>
              {expertise.map((d) => (
                <li key={d.id} className={styles.whyItem}>
                  <h3 className={styles.whyTitle}>{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* G.05 Testimonials and clients */}
      <Section id="testimonials" labelledBy="voices-title">
        <SectionHead id="voices-title" floor="G.05" title="What building owners say" />
        <Demo className={styles.voices}>
          <figure className={styles.leadQuote}>
            <blockquote>
              <p>“{lead.quote}”</p>
            </blockquote>
            <figcaption className={styles.cite}>
              <span className={styles.citeName}>{lead.name}</span>
              <span>{lead.org}</span>
              <span className="meta">{lead.building}</span>
            </figcaption>
          </figure>
          <ul role="list" className={styles.quotes} ref={quotesRef}>
            {more.map((t, i) => (
              <li key={t.id} style={{ '--i': i }}>
                <figure className={styles.quote}>
                  <blockquote>
                    <p>“{t.quote}”</p>
                  </blockquote>
                  <figcaption className={styles.cite}>
                    <span className={styles.citeName}>{t.name}</span>
                    <span>{t.org}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Demo>
        <Demo className={styles.clients}>
          <h3 className={styles.clientsTitle}>Buildings on our service contracts</h3>
          <ul role="list" className={styles.clientGrid}>
            {clients.map((c) => (
              <li key={c.id} className={styles.client}>
                <span className={styles.clientName}>{c.name}</span>
                <span className="meta">{c.sector}</span>
              </li>
            ))}
          </ul>
        </Demo>
      </Section>

      {/* G.06 Coverage */}
      <Section id="coverage" tone="alt" labelledBy="coverage-title">
        <div className={styles.coverage}>
          <SectionHead
            id="coverage-title"
            floor="G.06"
            title={`From ${site.city} across western ${site.region}`}
            lead="We install and service lifts in these towns from our office in Chinniyampalayam."
            action={<TextLink to="/service-areas">Service areas</TextLink>}
            align="stack"
          />
          <Demo as="ol" role="list" className={styles.towns}>
            {locations.map((l) => (
              <li key={l.id} className={styles.town}>
                <span className={styles.townName}>{l.name}</span>
                <span className={styles.townKm}>{l.km === 0 ? 'Office' : `${l.km} km`}</span>
              </li>
            ))}
          </Demo>
        </div>
      </Section>

      {/* G.07 Vision and mission, just before the contact band */}
      <VisionMission floor="G.07" />

      <QuoteCta />
    </PourScroll>
  );
}
