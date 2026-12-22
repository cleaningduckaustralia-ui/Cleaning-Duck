// Runs after `vite build`. Writes one HTML file per page so search engines and AI
// assistants can read the content without running JavaScript, plus sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const client = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(client, 'dist');
const server = path.join(client, 'node_modules', '.prerender', 'entry-server.js');
const SITE = 'https://cleaningduckaustralia.com.au';

const { render, routes } = await import(pathToFileURL(server).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('index.html is missing <div id="root"></div>');

// React writes <title>, <meta> and <link> first; they belong in <head>.
const HEAD_TAGS = /^(?:<title[^>]*>[^<]*<\/title>|<meta[^>]*>|<link[^>]*>)+/;
const DEFAULT_TITLE = /<title>[^<]*<\/title>/;

const page = (route, html) => {
  const head = html.match(HEAD_TAGS)?.[0] || '';
  if (!head.includes('<title')) throw new Error(`${route}: no title in rendered page`);
  return template
    .replace(DEFAULT_TITLE, '')
    .replace('</head>', () => `${head}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${route}">${html.slice(head.length)}</div>`);
};

const write = (file, html) => {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
};

// Plain app page for blog posts added later through the admin (see _redirects).
write('app.html', template);

for (const { path: route } of routes) {
  const html = page(route, await render(route));
  if (/noindex/.test(html)) throw new Error(`${route}: rendered as "not found"`);
  write(route === '/' ? 'index.html' : `${route.slice(1)}.html`, html);
}
write('404.html', page('404', await render('/404')));

const urls = routes.map(({ path: route, lastmod }) =>
  `  <url><loc>${SITE}${route}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`);

console.log(`Prerendered ${routes.length} pages, 404.html and sitemap.xml`);
