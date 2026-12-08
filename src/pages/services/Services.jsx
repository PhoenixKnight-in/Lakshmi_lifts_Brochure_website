import { ArrowRight } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Button from '../../components/ui/Button.jsx';
import Photo from '../../components/ui/Photo.jsx';
import Faq from '../../components/ui/Faq.jsx';
import Demo from '../../components/ui/Demo.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import BeforeAfter from '../../components/blocks/BeforeAfter.jsx';
import { services, process, amcPlans } from '../../data/services.js';
import { faqs } from '../../data/faqs.js';
import { site } from '../../config/site.js';
import styles from './Services.module.css';

export default function Services() {
  return (
    <>
      <Seo
        title="Lift services"
        description="Lift design and manufacturing, sales and installation, annual maintenance contracts, repair and modernization across Coimbatore and western Tamil Nadu."
      />
      <PageHead
        title="One team from the first drawing to the hundredth service visit"
        lead="Lakshmi Lifts designs, builds, installs, maintains and repairs lifts. Because the same team does all of it, nothing is lost between contractors."
      >
        <nav aria-label="Services on this page" className={styles.jump}>
          <ol role="list">
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={styles.jumpLink}>
                  <span className={styles.jumpNo}>{s.number}</span>
                  {s.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHead>

      {services.map((s, i) => (
        <Section key={s.id} id={s.id} tone={i % 2 ? 'alt' : 'page'} labelledBy={`${s.id}-title`}>
          <div className={`${styles.chapter} ${i % 2 ? styles.flip : ''}`}>
            {s.id === 'repair' ? (
              // Stand-in photographs, not one real lift: replace with a client before/after pair.
              <Demo className={styles.media}>
                <BeforeAfter
                  before="modernize-before"
                  after="modernize-after"
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
              </Demo>
            ) : (
              <Photo
                slot={s.photo}
                sizes="(max-width: 900px) 100vw, 45vw"
                className={styles.photo}
              />
            )}
            <div className={styles.body}>
              <SectionHead
                id={`${s.id}-title`}
                floor={`3.${s.number}`}
                title={s.name}
                runOn={s.line}
                align="stack"
              />
              <p className={styles.text}>{s.text}</p>
              <ul role="list" className={styles.items}>
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              {s.id === 'repair' && (
                <Button
                  to="/quote?type=modernization"
                  variant="secondary"
                  icon={ArrowRight}
                  className={styles.chapterAction}
                >
                  Plan a repair or upgrade
                </Button>
              )}
            </div>
          </div>
        </Section>
      ))}

      <Section id="process" tone="dark" labelledBy="process-title">
        <SectionHead
          id="process-title"
          floor="3.05"
          title="From survey to handover"
          lead="A new lift usually takes eight to twelve weeks from order. Each step ends with something you can check."
        />
        <ol role="list" className={styles.steps}>
          {process.map((p) => (
            <li key={p.step} className={styles.step}>
              <span className={styles.stepNo}>{p.step}</span>
              <h3 className={styles.stepTitle}>{p.title}</h3>
              <p className={styles.stepText}>{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="service-contracts" labelledBy="amc-title">
        <SectionHead
          id="amc-title"
          floor="3.06"
          title="Annual maintenance contracts"
          lead={`Every contract includes a monthly visit, a logbook in the machine room and the breakdown line. ${site.contact.breakdownLine.value}.`}
          action={
            <Button to="/quote?type=amc" variant="secondary" icon={ArrowRight}>
              Ask about a contract
            </Button>
          }
        />
        <Demo as="ul" role="list" className={styles.plans}>
          {amcPlans.plans.map((p) => (
            <li key={p.id} className={styles.plan}>
              <h3 className={styles.planName}>{p.name}</h3>
              <p className={styles.planVisits}>{p.visits}</p>
              <ul role="list" className={styles.planCovers}>
                {p.covers.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className={styles.planExcludes}>{p.excludes}</p>
            </li>
          ))}
        </Demo>
      </Section>

      <Section id="questions" tone="alt" labelledBy="faq-title">
        <div className={styles.split}>
          <SectionHead id="faq-title" floor="3.07" title="Questions we are asked" align="stack" />
          <Faq items={faqs.general} />
        </div>
      </Section>

      <QuoteCta />
    </>
  );
}
