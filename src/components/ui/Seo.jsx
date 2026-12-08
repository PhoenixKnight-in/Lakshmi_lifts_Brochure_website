import { useLocation } from 'react-router';
import { site } from '../../config/site.js';

/**
 * Per-route metadata. React 19 hoists <title>, <meta> and <link> into <head>.
 * `title` is the page name; the brand suffix is added here.
 */
export default function Seo({
  title,
  description,
  image,
  type = 'website',
  jsonLd,
  noindex = false,
}) {
  const { pathname } = useLocation();
  const full = title
    ? `${title} | ${site.name}, ${site.city}`
    : `${site.name} | Lifts in ${site.city}`;
  const canonical = `${site.url}${pathname === '/' ? '' : pathname.replace(/\/$/, '')}`;
  const og = image ? `${site.url}${image}` : `${site.url}/og-default.jpg`;
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={og} />
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </>
  );
}
