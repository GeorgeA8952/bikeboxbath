import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { origin, pages, pathFor, canonicalFor } from '../dist/routes.js';
import { renderPage } from '../dist/page-content.js';
import { CONTACT, escapeHtml } from '../dist/enquiry.js';

const output = resolve(import.meta.dirname, '../dist');
const brand = 'bikebox<span>bath</span>';
const topLinks = [
  ['box', 'The bike box'],
  ['pricing', 'Prices & hire'],
  ['airlines', 'Airline guide'],
  ['about', 'Contact'],
  ['enquire', 'Request your dates'],
];
const footerLinks = [['terms', 'Hire terms'], ['privacy', 'Privacy notice'], ['credits', 'Credits']];
const styles = ['styles', 'race', 'light', 'admin', 'journey', 'launch', 'public'];
const org = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Bike Box Bath',
  url: origin,
  email: CONTACT,
  areaServed: { '@type': 'City', name: 'Bath' },
};

function navLink([route, label], active) {
  const current = route === active ? ' aria-current="page"' : '';
  const className = route === 'enquire' ? ' class="button button-small"' : '';
  return `<a href="${pathFor(route)}" data-nav="${route}"${className}${current}>${escapeHtml(label)}</a>`;
}

function documentHtml(route) {
  const page = pages[route];
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const canonical = canonicalFor(route);
  return `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#f5f6f0">
  <meta name="robots" content="${page.index ? 'index,follow' : 'noindex,follow'}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_GB">
  <meta property="og:site_name" content="Bike Box Bath">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${origin}/assets/bath.jpg">
  <meta property="og:image:alt" content="Pulteney Bridge in Bath, Somerset">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  ${styles.map(name => `<link rel="stylesheet" href="${name}.css">`).join('\n  ')}
  ${route === 'home' ? `<script type="application/ld+json">${JSON.stringify(org)}</script>` : ''}
</head>
<body data-route="${route}">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a href="./" class="brand" aria-label="Bike Box Bath home">${brand}</a>
      <button id="menu-toggle" class="menu-toggle" aria-expanded="false" aria-controls="main-nav" hidden>Menu</button>
      <nav id="main-nav" aria-label="Main navigation">${topLinks.map(item => navLink(item, route)).join('')}</nav>
    </div>
  </header>
  <main id="main" tabindex="-1">${renderPage[route]()}</main>
  <footer class="site-footer">
    <div class="shell footer-top">
      <div><a href="./" class="footer-brand">${brand}</a><p>Bike box hire in Bath, Somerset</p></div>
      <a class="email-link" href="mailto:${CONTACT}">${CONTACT}</a>
    </div>
    <div class="shell footer-bottom">
      <span>© Bike Box Bath</span>
      <nav aria-label="Footer navigation">
        ${footerLinks.map(item => navLink(item, route)).join('')}
        <a href="${pathFor('admin')}" id="admin-link" hidden>Admin</a>
      </nav>
      <a href="contact.html">Collection by appointment</a>
    </div>
  </footer>
  <div id="notice" class="toast" role="status" aria-live="polite"></div>
  <script type="module" src="app.js"></script>
</body>
</html>
`;
}

export async function writePages() {
  await Promise.all(Object.entries(pages).map(([route, page]) => writeFile(resolve(output, page.file), documentHtml(route))));
  const urls = Object.keys(pages).filter(route => pages[route].index)
    .map(route => `  <url><loc>${canonicalFor(route)}</loc></url>`).join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await Promise.all([
    writeFile(resolve(output, 'sitemap.xml'), sitemap),
    writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`),
  ]);
}
