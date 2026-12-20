// Renders every route to static HTML so crawlers and AWS reviewers see full content without JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, ROUTES, canonical, company, founders } = await import(path.join(root, 'dist-ssr/entry-server.js'));
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const org = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: company.name, url: company.url, logo: company.url + '/logo-512.png', email: company.email, foundingDate: String(company.founded), sameAs: [company.linkedin], founder: founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.role })) },
    { '@type': 'SoftwareApplication', name: company.name, applicationCategory: 'BusinessApplication', operatingSystem: 'Web browser', url: company.url, description: company.oneLiner },
    { '@type': 'WebSite', name: company.name, url: company.url },
  ],
};

for (const [route, meta] of Object.entries(ROUTES)) {
  const url = canonical(route === '/404' ? '/' : route);
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? '<meta name="robots" content="noindex, nofollow" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Tenderwise" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${company.url}/og.jpg" />`,
    `<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${company.url}/og.jpg" />`,
    route === '/' ? `<script type="application/ld+json">${JSON.stringify(org)}</script>` : '',
  ].join('\n    ');
  const html = template.replace('<!--head-->', head).replace('<div id="root"><!--app--></div>', `<div id="root" data-route="${route === '/404' ? '/__missing' : route}">${render(route === '/404' ? '/__missing' : route)}</div>`);
  const out = route === '/' ? 'index.html' : route === '/404' ? '404.html' : `${route.slice(1)}/index.html`;
  fs.mkdirSync(path.dirname(path.join(dist, out)), { recursive: true });
  fs.writeFileSync(path.join(dist, out), html);
  // Flat copy (aws.html) for hosts that map /aws to aws.html instead of aws/index.html.
  if (out.endsWith('/index.html')) fs.writeFileSync(path.join(dist, `${route.slice(1)}.html`), html);
  console.log('prerendered', route, '->', out);
}
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
