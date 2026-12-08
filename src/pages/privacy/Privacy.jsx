import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section from '../../components/ui/Section.jsx';
import Demo from '../../components/ui/Demo.jsx';
import { privacy } from '../../data/privacy.js';
import { site } from '../../config/site.js';
import { mailHref } from '../../lib/contact-links.js';
import { slugify, dateFmt } from '../../lib/text.js';
import styles from './Privacy.module.css';

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy"
        description="How Lakshmi Lifts handles the details you send through this website: what we collect, how forms are delivered and how to ask us to delete your details."
      />
      <PageHead
        title="Privacy"
        lead="What happens to the details you send us through this website."
      >
        <p className={styles.updated}>
          Last updated{' '}
          <time dateTime={privacy.updated}>{dateFmt.format(new Date(privacy.updated))}</time>
        </p>
      </PageHead>
      <Section id="policy" aria-label="Privacy notice">
        <Demo className={styles.body}>
          {privacy.sections.map((s) => (
            <section key={s.title} aria-labelledby={slugify(s.title)} className={styles.part}>
              <h2 id={slugify(s.title)} className={styles.h2}>
                {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </section>
          ))}
          <section aria-labelledby="privacy-contact" className={styles.part}>
            <h2 id="privacy-contact" className={styles.h2}>
              Contact
            </h2>
            <p>
              {site.name}, {site.offices[0].district}, {site.offices[0].city}. Email{' '}
              <a href={mailHref('Privacy request')}>{site.contact.email.value}</a>.
            </p>
          </section>
        </Demo>
      </Section>
    </>
  );
}
