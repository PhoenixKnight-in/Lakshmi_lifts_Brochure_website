import { ArrowRight } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Button from '../../components/ui/Button.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import Demo from '../../components/ui/Demo.jsx';
import BeforeAfter from '../../components/blocks/BeforeAfter.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { signs, upgrades, stages } from '../../data/modernization.js';
import styles from './Modernization.module.css';

export default function Modernization() {
  return (
    <>
      <Seo
        title="Lift modernization"
        description="Modernize an older lift and keep its shaft: new controller, drive, automatic doors, car interior and safety devices, fitted in stages to keep downtime short."
      />
      <PageHead
        title="Keep the shaft, replace what has worn out"
        lead="Most lifts over fifteen years old do not need replacing. A new controller, drive and doors make them ride, stop and open like new, for a fraction of the cost and without civil work."
      >
        <div className={styles.headActions}>
          <Button to="/quote?type=modernization" icon={ArrowRight}>
            Book an inspection
          </Button>
        </div>
      </PageHead>

      <Section id="compare" labelledBy="compare-title">
        <div className={styles.compare}>
          <div className={styles.compareCopy}>
            <SectionHead
              id="compare-title"
              floor="5.01"
              title="The same entrance, before and after"
              align="stack"
            />
            <p className={styles.text}>
              Drag the handle, or focus it and use the arrow keys, to compare. Reference photographs
              are shown while our own before-and-after pairs are prepared.
            </p>
            <TextLink to="/credits">Photo credits</TextLink>
          </div>
          <Demo>
            <BeforeAfter
              before="modernize-before"
              after="stretcher"
              sizes="(max-width: 900px) 100vw, 60vw"
            />
          </Demo>
        </div>
      </Section>

      <Section id="signs" tone="alt" labelledBy="signs-title">
        <div className={styles.split}>
          <SectionHead
            id="signs-title"
            floor="5.02"
            title="Signs a lift is due"
            lead="One of these is a reason to call us. Three or more usually means modernization costs less than repairing the old parts again."
            align="stack"
          />
          <ul role="list" className={styles.signs}>
            {signs.map((s) => (
              <li key={s} className={styles.sign}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="upgrades" labelledBy="upgrades-title">
        <SectionHead
          id="upgrades-title"
          floor="5.03"
          title="What we upgrade"
          lead="Choose all of it or only what your lift needs. The inspection report tells you which parts can stay."
        />
        <ul role="list" className={styles.upgrades}>
          {upgrades.map((u) => (
            <li key={u.id} className={styles.upgrade}>
              <h3 className={styles.upgradeTitle}>{u.title}</h3>
              <p>{u.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="how" tone="dark" labelledBy="how-title">
        <SectionHead
          id="how-title"
          floor="5.04"
          title="Done in stages, so the building keeps moving"
          lead="Parts are made before the lift is stopped. The building is usually without its lift for days, not weeks."
        />
        <ol role="list" className={styles.stages}>
          {stages.map((s) => (
            <li key={s.step} className={styles.stage}>
              <span className={styles.stageNo}>{s.step}</span>
              <h3 className={styles.stageTitle}>{s.title}</h3>
              <p className={styles.stageText}>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="read-more" tone="alt" labelledBy="more-title">
        <div className={styles.more}>
          <h2 id="more-title" className={styles.moreTitle}>
            Not sure yet? <span className="run-on">Read the six signs in more detail</span>
          </h2>
          <TextLink to="/journal/signs-your-lift-needs-modernization">
            Signs your lift needs modernization
          </TextLink>
        </div>
      </Section>

      <QuoteCta
        title="Book an inspection of your lift."
        runOn="You get a written report of what to keep and what to replace"
        to="/quote?type=modernization"
        label="Book an inspection"
        whatsappText="Hello Lakshmi Lifts, I would like an inspection of an older lift for modernization."
      />
    </>
  );
}
