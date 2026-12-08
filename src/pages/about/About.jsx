import { Phone } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Photo from '../../components/ui/Photo.jsx';
import Demo from '../../components/ui/Demo.jsx';
import Button from '../../components/ui/Button.jsx';
import Figures from '../../components/blocks/Figures.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { site } from '../../config/site.js';
import { story, purpose } from '../../data/about.js';
import { values, milestones } from '../../data/proof.js';
import { telHref } from '../../lib/contact-links.js';
import styles from './About.module.css';

export default function About() {
  return (
    <>
      <Seo
        title="About us"
        description="Lakshmi Lifts designs, builds, installs and services lifts from Coimbatore: our story, credentials, values and the service team behind every lift."
      />
      <PageHead
        title="The people who draw your lift also look after it"
        lead={`A lift company from ${site.city}, with its own works and its own service team.`}
      />

      <Section id="story" labelledBy="story-title">
        <div className={styles.story}>
          <Photo
            slot="about-lobby"
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            className={styles.storyPhoto}
          />
          <div className={styles.storyBody}>
            <SectionHead id="story-title" floor="1.01" title="Our story" align="stack" />
            <Demo className={styles.storyText}>
              {story.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Demo>
          </div>
        </div>
      </Section>

      <Figures />

      <Section id="milestones" labelledBy="milestones-title">
        <SectionHead id="milestones-title" floor="1.02" title="How we got here" />
        <Demo as="ol" role="list" className={styles.timeline}>
          {milestones.items.map((m) => (
            <li key={m.year} className={styles.milestone}>
              <span className={styles.year}>{m.year}</span>
              <p>{m.text}</p>
            </li>
          ))}
        </Demo>
      </Section>

      <Section id="credentials" tone="alt" labelledBy="credentials-title">
        <div className={styles.split}>
          <SectionHead
            id="credentials-title"
            floor="1.03"
            title="Licences and standards"
            lead="Certificates are available to see at our office and are shared with every quotation."
            align="stack"
          />
          <Demo as="dl" className={styles.creds}>
            {site.credentials.map((c) => (
              <div key={c.id} className={styles.cred}>
                <dt>{c.name}</dt>
                <dd>{c.detail}</dd>
              </div>
            ))}
          </Demo>
        </div>
      </Section>

      <Section id="purpose" labelledBy="purpose-title">
        <h2 id="purpose-title" className="visually-hidden">
          Mission and vision
        </h2>
        <Demo className={styles.purpose}>
          <div className={styles.purposeItem}>
            <p className={styles.purposeLabel}>
              <span className={styles.purposeCode}>1.04</span> Mission
            </p>
            <p className={styles.purposeText}>{purpose.mission}</p>
          </div>
          <div className={styles.purposeItem}>
            <p className={styles.purposeLabel}>
              <span className={styles.purposeCode}>1.05</span> Vision
            </p>
            <p className={styles.purposeText}>{purpose.vision}</p>
          </div>
        </Demo>
      </Section>

      <Section id="values" tone="alt" labelledBy="values-title">
        <SectionHead id="values-title" floor="1.06" title="How we work" />
        <ul role="list" className={styles.values}>
          {values.map((v) => (
            <li key={v.id} className={styles.value}>
              <h3 className={styles.valueTitle}>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="service-line" labelledBy="line-title">
        <div className={styles.line}>
          <SectionHead
            id="line-title"
            floor="1.07"
            title="A breakdown line that answers"
            lead={`${site.contact.breakdownLine.value}. Service customers reach a technician who knows their lift.`}
            align="stack"
          />
          <Demo className={styles.lineAction}>
            <Button href={telHref(site.contact.servicePhone)} variant="secondary" icon={Phone}>
              Call the service line
            </Button>
            <p className={styles.lineNumber}>{site.contact.servicePhone.display}</p>
          </Demo>
        </div>
      </Section>

      <QuoteCta />
    </>
  );
}
