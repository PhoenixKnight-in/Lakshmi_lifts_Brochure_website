import { Phone } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Photo from '../../components/ui/Photo.jsx';
import Demo from '../../components/ui/Demo.jsx';
import Button from '../../components/ui/Button.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import Figures from '../../components/blocks/Figures.jsx';
import VisionMission from '../../components/blocks/VisionMission.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { site } from '../../config/site.js';
import { story, expertise, approach } from '../../data/about.js';
import { telHref } from '../../lib/contact-links.js';
import styles from './About.module.css';

function Points({ items }) {
  return (
    <ul role="list" className={styles.points}>
      {items.map((v) => (
        <li key={v.id} className={styles.point}>
          <h3 className={styles.pointTitle}>{v.title}</h3>
          <p>{v.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <>
      <Seo
        title="About us"
        description="Lakshmi Lifts designs, manufactures and maintains lifts for homes, offices, hospitals and factories from Chinniyampalayam, Coimbatore: our expertise, approach, vision and mission."
      />
      <PageHead
        title="Lifts made with precision in Coimbatore"
        lead="Reliable, safe lift solutions for residential, commercial and industrial buildings."
      />

      <Section id="story" labelledBy="story-title">
        <div className={styles.story}>
          <Photo
            slot="home-lift-hall"
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            className={styles.storyPhoto}
          />
          <div className={styles.storyBody}>
            <SectionHead id="story-title" floor="1.01" title={story.title} align="stack" />
            <div className={styles.storyText}>
              {story.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Figures />

      <Section id="expertise" labelledBy="expertise-title">
        <SectionHead id="expertise-title" floor="1.02" title="Our expertise" />
        <Points items={expertise} />
      </Section>

      <Section id="approach" tone="alt" labelledBy="approach-title">
        <SectionHead id="approach-title" floor="1.03" title="Our proactive approach" />
        <Points items={approach} />
      </Section>

      <Section id="credentials" labelledBy="credentials-title">
        <div className={styles.split}>
          <SectionHead
            id="credentials-title"
            floor="1.04"
            title="Licences and standards"
            lead="See our certificates online, or ask to see the originals at our office."
            action={<TextLink to="/certificates">View the certificates</TextLink>}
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

      <VisionMission floor="1.05" />

      <Section id="call-us" labelledBy="line-title">
        <div className={styles.line}>
          <SectionHead
            id="line-title"
            floor="1.06"
            title="Call us"
            lead="For a new lift, a service visit or a breakdown, call either number."
            align="stack"
          />
          <div className={styles.lineAction}>
            <Button href={telHref()} variant="secondary" icon={Phone}>
              Call {site.contact.phone.display}
            </Button>
            <Button href={telHref(site.contact.phone2)} variant="secondary" icon={Phone}>
              Call {site.contact.phone2.display}
            </Button>
          </div>
        </div>
      </Section>

      <QuoteCta />
    </>
  );
}
