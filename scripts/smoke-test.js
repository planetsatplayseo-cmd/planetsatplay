#!/usr/bin/env node
/**
 * Boots the app and checks every page: status, <title>, meta description,
 * canonical, single <h1>, valid JSON-LD, plus SEO files & redirects.
 */
process.env.NODE_ENV = 'test';
const http = require('http');
const fs = require('fs');
const path = require('path');
const app = require('../server');
const { services, zodiac } = require('../data/content');
const { onlineLocations, topLocations } = require('../data/locations');
const mumbaiAreas = require('../data/mumbai-areas');
const site = require('../config/site');

const pages = [
  '/', '/astrologers-in-india/', ...mumbaiAreas.map((a) => `/astrologer-in-${a.slug}/`), ...onlineLocations.map((location) => `/astrologer-in-${location.slug}/`),
  '/about/', '/services/', ...services.map((s) => `/${s.slug}/`),
  '/zodiac-signs/', ...zodiac.map((z) => `/zodiac-signs/${z.slug}/`),
  '/reviews/', '/contact/', '/privacy-policy/', '/terms-and-conditions/', '/sitemap/', '/thank-you/',
];

const server = app.listen(0, async () => {
  const base = `http://127.0.0.1:${server.address().port}`;
  const get = (p, opts = {}) =>
    new Promise((res, rej) => {
      const req = http.request(base + p, { method: opts.method || 'GET', headers: opts.headers || {} }, (r) => {
        let b = ''; r.on('data', (c) => (b += c)); r.on('end', () => res({ status: r.statusCode, headers: r.headers, body: b }));
      });
      req.on('error', rej); if (opts.body) req.write(opts.body); req.end();
    });

  let fails = 0;
  const ok = (cond, msg) => { if (!cond) { fails++; console.log('  ✗', msg); } };
  const titles = new Set(), descs = new Set();

  for (const p of pages) {
    const r = await get(p);
    const title = (r.body.match(/<title>([^<]*)<\/title>/) || [])[1];
    const desc = (r.body.match(/<meta name="description" content="([^"]*)"/) || [])[1];
    const h1s = (r.body.match(/<h1[\s>]/g) || []).length;
    ok(r.status === 200, `${p} status ${r.status}`);
    ok(title && title.replace(/&amp;/g,'&').length <= 70, `${p} title length ${title && title.length}`);
    ok(desc && desc.replace(/&amp;/g,'&').length >= 70 && desc.replace(/&amp;/g,'&').length <= 160, `${p} description length ${desc && desc.length}`);
    ok(/<link rel="canonical" href="https:\/\/[^"]+"/.test(r.body), `${p} canonical`);
    ok(h1s === 1, `${p} has ${h1s} <h1>`);
    ok(((r.body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/<[^>]+>/g, '').trim().length >= 15, `${p} <h1> says what the page is about`);
    ok(!site.gtmId || r.body.split(`gtm.js?id=${site.gtmId}`).length === 2, `${p} has the Google tag exactly once`);
    ok(!titles.has(title), `${p} duplicate title`); titles.add(title);
    ok(!descs.has(desc), `${p} duplicate description`); descs.add(desc);
    ok(/class="whatsapp-float"/.test(r.body), `${p} has floating WhatsApp button`);
    ok(/class="call-float"/.test(r.body), `${p} has floating call button`);
    const ld = (r.body.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1];
    try { JSON.parse(ld); } catch { ok(false, `${p} invalid JSON-LD`); }
    const noAlt = (r.body.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length;
    ok(noAlt === 0, `${p} ${noAlt} images without alt`);
    for (const [, src] of r.body.matchAll(/(?:srcset|src)="(\/images\/[^"]+)"/g)) {
      ok(fs.existsSync(path.join(__dirname, '../public', src)), `${p} missing image ${src}`);
    }
    console.log(`${r.status === 200 ? '✓' : '✗'} ${p}  —  ${title}`);
  }

  const checks = [
    ['/sitemap.xml', (r) =>
      r.status === 200 &&
      /<urlset /.test(r.body) &&
      (r.body.match(/<loc>/g) || []).length === pages.length - 1 &&
      r.body.includes(`${site.baseUrl}/astrologers-in-india/`) &&
      onlineLocations.every((location) => r.body.includes(`${site.baseUrl}/astrologer-in-${location.slug}/`)) &&
      r.body.includes(`<lastmod>${site.locationsUpdated}</lastmod>`)],
    ['/robots.txt', (r) =>
      r.status === 200 &&
      /User-agent: \*/.test(r.body) &&
      r.body.includes(`Sitemap: ${site.baseUrl}/sitemap.xml`) &&
      r.body.includes('Disallow: /thank-you/')],
    ['/site.webmanifest', (r) => r.status === 200],
    ['/llms.txt', (r) =>
      r.status === 200 &&
      r.body.includes(site.legalName) &&
      r.body.includes('Online consultation locations:') &&
      onlineLocations.every((location) =>
        r.body.includes(location.city) && r.body.includes(`${site.baseUrl}/astrologer-in-${location.slug}/`)
      )],
    ['/about', (r) => r.status === 301 && r.headers.location === '/about/'],
    ['/About-Us/', (r) => r.status === 301],
    ['/contact-us/', (r) => r.status === 301 && r.headers.location === '/contact/'],
    ['/does-not-exist/', (r) => r.status === 404 && /noindex/.test(r.body)],
    ['/css/style.css', (r) => r.status === 200],
  ];
  for (const [p, fn] of checks) { const r = await get(p); const pass = fn(r); ok(pass, `${p} check (status ${r.status})`); console.log(`${pass ? '✓' : '✗'} ${p}`); }

  const home = await get('/');
  ok(/<h1[^>]*>Astrologer in Mumbai\b/.test(home.body), 'homepage H1 targets Astrologer in Mumbai');
  ok(/<h2[^>]*>Frequently Asked Questions<\/h2>/.test(home.body), 'homepage includes visible FAQs');
  ok((home.body.match(/<summary>/g) || []).length === 12, 'homepage includes 12 visible FAQs');
  ok(home.body.includes('Where can I consult an astrologer in Mumbai?'), 'homepage answers a local-intent query');
  ok(/"@type":"FAQPage"/.test(home.body), 'homepage includes FAQ structured data');
  ok(home.body.includes('501-502, OIA House') && home.body.includes('Chakala, Andheri East'), 'homepage includes the business address');

  ok(topLocations.length === 40 && topLocations.every(Boolean), '40 top cities have in-depth content');
  const support = await get('/anxiety-depression-guidance/');
  ok(support.body.includes('tel:14416') && support.body.includes('cannot diagnose or cure'), 'anxiety page shows the helpline and the medical notice');
  // public/js/main.js recognises contact links by these prefixes; if a link format changes, click tracking must change too.
  ok(site.phoneHref.startsWith('tel:+91') && site.whatsapp.startsWith('https://wa.me/') && home.body.includes('data-booking href="https://wa.me/') && !home.body.includes('forms.gle'), 'contact links match the click tracking');
  for (const area of mumbaiAreas) {
    const r = await get(`/astrologer-in-${area.slug}/`);
    ok(new RegExp(`<h1[^>]*>Astrologer in ${area.area}`).test(r.body), `${area.area} page targets its area`);
    ok(r.body.includes('OIA House') && r.body.includes('Reaching the office from'), `${area.area} page says where the office really is`);
    ok(home.body.includes(`href="/astrologer-in-${area.slug}/"`), `homepage links to ${area.area}`);
  }
  const cityGuides = new Map();
  for (const location of onlineLocations) {
    const r = await get(`/astrologer-in-${location.slug}/`);
    ok(r.body.includes(`Astrologer in ${location.city}`), `${location.city} page targets its city`);
    ok(r.body.includes(`there is no local office in ${location.city}`), `${location.city} page does not imply a local office`);
    ok(r.body.includes(`Online Vedic astrology consultation in ${location.city}`), `${location.city} schema identifies online service`);
    ok((r.body.match(/<summary>/g) || []).length === 12, `${location.city} page has 12 FAQs`);
    if (topLocations.includes(location)) ok(r.body.includes('city-guide__long'), `${location.city} page shows its in-depth sections`);
    const guide = (r.body.match(/<section class="section city-guide"[\s\S]*?<\/section>/) || [])[0] || '';
    ok(guide && r.body.indexOf(guide) < r.body.indexOf('id="faq"'), `${location.city} city guide appears before the FAQ`);
    const guideText = guide.replace(/<[^>]+>/g, ' ').replace(/Astrologer in [A-Za-z -]+/g, '').replace(/\s+/g, ' ');
    ok(!cityGuides.has(guideText), `${location.city} city guide duplicates ${cityGuides.get(guideText)}`);
    cityGuides.set(guideText, location.city);
    const faqColumns = [...r.body.matchAll(/<div class="faq__column">([\s\S]*?)<\/div>/g)];
    ok(faqColumns.length === 2, `${location.city} page has two FAQ columns`);
    faqColumns.forEach((column, index) => {
      ok((column[1].match(/<summary>/g) || []).length === 6, `${location.city} FAQ column ${index + 1} has six questions`);
    });
  }

  // Every page except the contact form (and its thank-you step) shows 12 FAQs as 6 + 6,
  // the FAQPage schema matches the visible questions, and no two pages share the same FAQ set.
  const faqSets = new Map();
  for (const p of pages.filter((x) => x !== '/contact/' && x !== '/thank-you/')) {
    const r = await get(p);
    const visible = [...r.body.matchAll(/<summary>([\s\S]*?)<\/summary>/g)].map((m) => m[1].trim());
    ok(visible.length === 12, `${p} shows ${visible.length} FAQs (expected 12)`);
    const cols = [...r.body.matchAll(/<div class="faq__column">([\s\S]*?)<\/div>/g)];
    ok(cols.length === 2 && cols.every((c) => (c[1].match(/<summary>/g) || []).length === 6), `${p} FAQs are not 6 + 6`);
    const graph = JSON.parse((r.body.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || '{}')['@graph'] || [];
    const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
    ok(faqNode && faqNode.mainEntity.length === 12, `${p} FAQPage schema missing or not 12 questions`);
    const key = visible.join('|');
    ok(!faqSets.has(key) || p.startsWith('/astrologer-in-'), `${p} reuses the FAQ set of ${faqSets.get(key)}`);
    faqSets.set(key, p);
    ok(graph.some((n) => n.speakable), `${p} WebPage has no speakable`);
  }
  const contact = await get('/contact/');
  ok(!/class="section faq"/.test(contact.body), '/contact/ should not show FAQs');
  console.log('✓ FAQ checks (12 per page, 6 + 6, schema, uniqueness)');

  const bad = await get('/contact/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'name=A&phone=1' });
  ok(bad.status === 422, 'invalid form should 422'); console.log(`${bad.status === 422 ? '✓' : '✗'} POST /contact/ validation`);
  const good = await get('/contact/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'name=Test+User&phone=%2B91+9999999999&email=t%40e.com&service=Forecast&source=smoke-test' });
  ok(good.status === 303, 'valid form should 303'); console.log(`${good.status === 303 ? '✓' : '✗'} POST /contact/ success`);

  console.log(fails ? `\n${fails} check(s) failed` : `\nAll checks passed (${pages.length} pages)`);
  server.close(); process.exit(fails ? 1 : 0);
});
