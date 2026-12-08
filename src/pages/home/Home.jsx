import { ArrowRight } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Button from '../../components/ui/Button.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import Photo from '../../components/ui/Photo.jsx';
import Card from '../../components/ui/Card.jsx';
import Demo from '../../components/ui/Demo.jsx';
import BeforeAfter from '../../components/blocks/BeforeAfter.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import Figures from '../../components/blocks/Figures.jsx';
import HomeHero from './HomeHero.jsx';
import ProductDirectory from './ProductDirectory.jsx';
import { site } from '../../config/site.js';
import { services } from '../../data/services.js';
import { testimonials, clients, differentiators } from '../../data/proof.js';
import { posts } from '../../data/posts.js';
import { locations } from '../../data/locations.js';
import { organizationLd } from '../../lib/seo.js';
import styles from './Home.module.css';

const dateFmt = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export default function Home() {
  const [lead, ...more] = testimonials;
  return (
    <>
      <Seo
        description="Passenger, goods, stretcher and home lifts designed, built, installed and serviced by Lakshmi Lifts in Coimbatore and western Tamil Nadu."
        jsonLd={organizationLd()}
      />
      <HomeHero />

      {/* G.01 Introduction and credentials */}
      <Section id="introduction" tone="alt" labelledBy="intro-title">
        <div className={styles.intro}>
          <SectionHead
            id="intro-title"
            floor="G.01"
            title="We draw the lift, build it in our works and service it for as long as it runs"
            align="stack"
          />
          <div className={styles.introBody}>
            <p className={styles.introText}>
              Most lift problems start when one company sells the lift, another installs it and a
              third is called when it breaks down. Lakshmi Lifts does all three, from a works in{' '}
              {site.city}, so the engineer who measured your shaft is the one who answers when it
              needs attention.
            </p>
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

      <ProductDirectory />

      {/* G.03 Modernization */}
      <Section id="modernization" tone="alt" labelledBy="modern-title">
        <div className={styles.modern}>
          <div className={styles.modernCopy}>
            <SectionHead
              id="modern-title"
              floor="G.03"
              title="Modernize an older lift and keep its shaft"
              align="stack"
            />
            <p className={styles.bodyText}>
              We keep the shaft, rails and often the car frame, and replace the parts that wear out:
              the controller, drive, doors and operating panels. The work is done in stages, so your
              building is without its lift for days, not weeks.
            </p>
            <ul role="list" className={styles.ticks}>
              <li>Levels flush at every floor again</li>
              <li>Automatic doors with a light curtain</li>
              <li>Rescue to the nearest floor in a power cut</li>
            </ul>
            <Button to="/modernization" variant="secondary" icon={ArrowRight}>
              Plan a modernization
            </Button>
          </div>
          <Demo>
            <BeforeAfter before="modernize-before" after="stretcher" />
          </Demo>
        </div>
      </Section>

      {/* G.04 Services */}
      <Section id="services" labelledBy="services-title">
        <div className={styles.services}>
          <div className={styles.servicesHead}>
            <SectionHead
              id="services-title"
              floor="G.04"
              title="From the first drawing to the hundredth service visit"
              align="stack"
            />
            <Photo
              slot="installation"
              sizes="(max-width: 900px) 100vw, 34vw"
              className={styles.servicesPhoto}
            />
          </div>
          <ol role="list" className={styles.serviceList}>
            {services.map((s) => (
              <li key={s.id} className={styles.service}>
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

      {/* G.05 Why Lakshmi Lifts */}
      <Section id="why" tone="alt" labelledBy="why-title">
        <div className={styles.why}>
          <Photo
            slot="car-top"
            sizes="(max-width: 900px) 100vw, 40vw"
            className={styles.whyPhoto}
          />
          <div>
            <SectionHead
              id="why-title"
              floor="G.05"
              title="Why building owners stay with us"
              align="stack"
            />
            <ul role="list" className={styles.whyGrid}>
              {differentiators.map((d) => (
                <li key={d.id} className={styles.whyItem}>
                  <h3 className={styles.whyTitle}>{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* G.06 Testimonials and clients */}
      <Section id="testimonials" labelledBy="voices-title">
        <SectionHead id="voices-title" floor="G.06" title="What building owners say" />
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
          <ul role="list" className={styles.quotes}>
            {more.map((t) => (
              <li key={t.id}>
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

      {/* G.07 Journal */}
      <Section id="journal" tone="alt" labelledBy="journal-title">
        <SectionHead
          id="journal-title"
          floor="G.07"
          title="Notes for building owners"
          action={<TextLink to="/journal">All articles</TextLink>}
        />
        <ul role="list" className={styles.posts}>
          {posts.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <Card
                to={`/journal/${p.slug}`}
                photo={p.photo}
                meta={[
                  p.category,
                  <time key="d" dateTime={p.date}>
                    {dateFmt.format(new Date(p.date))}
                  </time>,
                ]}
                title={p.title}
              />
            </li>
          ))}
        </ul>
      </Section>

      {/* G.08 Coverage */}
      <Section id="coverage" labelledBy="coverage-title">
        <div className={styles.coverage}>
          <SectionHead
            id="coverage-title"
            floor="G.08"
            title={`From ${site.city} across western ${site.region}`}
            lead="Technicians based in Coimbatore and Tiruppur reach most buildings in the region within the day."
            action={<TextLink to="/service-areas">Service areas</TextLink>}
            align="stack"
          />
          <Demo as="ol" role="list" className={styles.towns}>
            {locations.map((l) => (
              <li key={l.id} className={styles.town}>
                <span className={styles.townName}>{l.name}</span>
                <span className={styles.townKm}>{l.km === 0 ? 'Works' : `${l.km} km`}</span>
              </li>
            ))}
          </Demo>
        </div>
      </Section>

      <QuoteCta />
    </>
  );
}
