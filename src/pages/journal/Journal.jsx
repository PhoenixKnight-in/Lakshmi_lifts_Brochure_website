import { useState } from 'react';
import { useLocation } from 'react-router';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section from '../../components/ui/Section.jsx';
import Card from '../../components/ui/Card.jsx';
import QuoteCta from '../../components/blocks/QuoteCta.jsx';
import { posts, postCategories } from '../../data/posts.js';
import { slugify, readingMinutes, dateFmt } from '../../lib/text.js';
import styles from './Journal.module.css';

const meta = (p) => [
  p.category,
  <time key="d" dateTime={p.date}>
    {dateFmt.format(new Date(p.date))}
  </time>,
  `${readingMinutes(p.body)} min read`,
];

export default function Journal() {
  const { hash } = useLocation();
  const [filter, setFilter] = useState(() => {
    const c = postCategories.find((x) => slugify(x) === hash.slice(1));
    return c ?? 'all';
  });
  const shown = filter === 'all' ? posts : posts.filter((p) => p.category === filter);
  const [lead, ...rest] = shown;

  const choose = (c) => {
    setFilter(c);
    window.history.replaceState(null, '', c === 'all' ? '/journal' : `/journal#${slugify(c)}`);
  };

  return (
    <>
      <Seo
        title="Journal"
        description="Plain guides for building owners: choosing a home lift, what a maintenance contract covers, when to modernize and how to plan a lift shaft."
      />
      <PageHead
        title="Notes for building owners"
        lead="Plain answers to the questions we are asked at site surveys, written by our engineers."
      />

      <Section id="articles" labelledBy="articles-title">
        <h2 id="articles-title" className="visually-hidden">
          Articles
        </h2>
        <div role="group" aria-label="Show articles about" className={styles.filters}>
          {['all', ...postCategories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              className={styles.filter}
              onClick={() => choose(c)}
            >
              {c === 'all' ? 'All articles' : c}
            </button>
          ))}
        </div>

        <p className="visually-hidden" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'article' : 'articles'} shown
        </p>

        {lead && (
          <div className={styles.lead}>
            <Card
              to={`/journal/${lead.slug}`}
              photo={lead.photo}
              sizes="(max-width: 900px) 100vw, 60vw"
              meta={meta(lead)}
              title={lead.title}
              text={lead.excerpt}
              feature
            />
          </div>
        )}
        {rest.length > 0 && (
          <ul role="list" className={styles.grid}>
            {rest.map((p) => (
              <li key={p.slug}>
                <Card to={`/journal/${p.slug}`} photo={p.photo} meta={meta(p)} title={p.title} />
              </li>
            ))}
          </ul>
        )}
      </Section>

      <QuoteCta
        title="Have a question we have not answered?"
        runOn="Ask the engineer who would survey your building"
      />
    </>
  );
}
