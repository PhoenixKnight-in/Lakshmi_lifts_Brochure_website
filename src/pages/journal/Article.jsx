import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Photo from '../../components/ui/Photo.jsx';
import Button from '../../components/ui/Button.jsx';
import Card from '../../components/ui/Card.jsx';
import NotFound from '../not-found/NotFound.jsx';
import { posts, postBySlug } from '../../data/posts.js';
import { site } from '../../config/site.js';
import { photo as photoMeta } from '../../lib/photos.js';
import { breadcrumbLd } from '../../lib/seo.js';
import { telHref, whatsappHref } from '../../lib/contact-links.js';
import { slugify, readingMinutes, dateFmt } from '../../lib/text.js';
import styles from './Article.module.css';

function Block({ b }) {
  if (b.type === 'h2')
    return (
      <h2 id={slugify(b.text)} className={styles.h2}>
        {b.text}
      </h2>
    );
  if (b.type === 'ul')
    return (
      <ul className={styles.list}>
        {b.items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    );
  return <p>{b.text}</p>;
}

export default function Article() {
  const { slug } = useParams();
  const post = postBySlug(slug);
  if (!post) return <NotFound />;

  const path = `/journal/${post.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Journal', path: '/journal' },
    { name: post.title, path },
  ];
  const toc = post.body.filter((b) => b.type === 'h2');
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const minutes = readingMinutes(post.body);
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: `${site.url}${photoMeta(post.photo).img.src}`,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
    mainEntityOfPage: `${site.url}${path}`,
  };

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        type="article"
        image={photoMeta(post.photo).img.src}
        jsonLd={[articleLd, breadcrumbLd(crumbs)]}
      />
      <PageHead crumbs={crumbs} title={post.title} lead={post.excerpt}>
        <p className={styles.meta} data-demo={post.demo ? '' : undefined}>
          <span>{post.category}</span>
          <time dateTime={post.date}>{dateFmt.format(new Date(post.date))}</time>
          <span>{minutes} min read</span>
        </p>
      </PageHead>

      <Section id="article" aria-label="Article">
        <Photo
          slot={post.photo}
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className={styles.hero}
        />
        <div className={styles.layout}>
          {toc.length > 1 && (
            <nav aria-label="In this article" className={styles.toc}>
              <p className={styles.tocTitle}>In this article</p>
              <ol role="list">
                {toc.map((h) => (
                  <li key={h.text}>
                    <a href={`#${slugify(h.text)}`} className={styles.tocLink}>
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className={styles.body}>
            {post.body.map((b, i) => (
              <Block key={i} b={b} />
            ))}

            <aside className={styles.ask} aria-label="Talk to an engineer">
              <h2 className={styles.askTitle}>Want this checked for your building?</h2>
              <p>An engineer can answer on the phone or visit to measure.</p>
              <div className={styles.askActions}>
                <Button to="/quote" icon={ArrowRight}>
                  Request a quote
                </Button>
                <Button href={telHref()} variant="secondary" icon={Phone}>
                  Call us
                </Button>
                <Button
                  href={whatsappHref(
                    `Hello Lakshmi Lifts, I read "${post.title}" and have a question.`,
                  )}
                  variant="secondary"
                  icon={MessageCircle}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </Button>
              </div>
            </aside>

            <Link to="/journal" className={styles.back} viewTransition>
              <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              All articles
            </Link>
          </div>
        </div>
      </Section>

      <Section id="related" tone="alt" labelledBy="related-title">
        <SectionHead id="related-title" title="Read next" />
        <ul role="list" className={styles.related}>
          {related.map((p) => (
            <li key={p.slug}>
              <Card
                to={`/journal/${p.slug}`}
                photo={p.photo}
                meta={[p.category, `${readingMinutes(p.body)} min read`]}
                title={p.title}
              />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
