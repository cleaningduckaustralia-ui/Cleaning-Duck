// Used only at build time by scripts/prerender.js to turn every route into real HTML.
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { STATIC_BLOGS } from './data/blogsData';
import { AREAS } from './data/areasData';
import { SUBURB_PAGES } from './data/suburbsData';
import { SERVICE_SLUGS } from './utils/constants';

// Every page that should exist as HTML and appear in the sitemap.
export const routes = [
  { path: '/' },
  { path: '/services' },
  ...SERVICE_SLUGS.map((slug) => ({ path: `/services/${slug}` })),
  ...AREAS.map((a) => ({ path: a.path })),
  ...SUBURB_PAGES.map((s) => ({ path: s.path })),
  { path: '/bond-cleaning-prices' },
  { path: '/checklist' },
  { path: '/request-quote' },
  { path: '/about' },
  { path: '/gallery' },
  { path: '/contact' },
  { path: '/blog' },
  ...STATIC_BLOGS.map((b) => ({ path: `/blog/${b.slug}`, lastmod: (b.updatedAt || b.createdAt).slice(0, 10) })),
];

export const render = async (path) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={`${base}${path}`} basename={import.meta.env.BASE_URL}>
      <AppShell />
    </StaticRouter>,
    {
      progressiveChunkSize: Infinity,
      onError: (err) => { throw err; },
    }
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
};
