/**
 * Per-city content for the online location pages, plus "nearby cities" links
 * (same state first, then same region) so every location page links to others —
 * this gives Googlebot crawl paths between the location pages, not just from the index page.
 */
const { onlineLocations } = require('../locations');

const content = {
  ...require('./part1'),
  ...require('./part2'),
  ...require('./part3'),
  ...require('./part4'),
  ...require('./part5'),
};

// Fail fast at boot if a city is added to data/locations.js without its own content.
const missing = onlineLocations.filter((l) => !content[l.slug]).map((l) => l.city);
if (missing.length) throw new Error(`Missing location content for: ${missing.join(', ')}`);

const SERVICE_KEYS = { b: 'birth-chart-reading', f: 'forecast', m: 'matching-of-horoscope', u: 'muhurat' };

// Cities people really do travel between, which state/region order alone would miss.
const CLUSTERS = [
  ['delhi', 'gurugram', 'noida', 'ghaziabad', 'faridabad'],
  ['bengaluru', 'mysuru', 'kochi', 'coimbatore', 'chennai'],
  ['goa', 'pune', 'hubli-dharwad'],
];

function nearbyFor(slug, max = 6) {
  const me = content[slug];
  // Start from the city after this one and wrap round, so every city page is linked from several others.
  const at = onlineLocations.findIndex((l) => l.slug === slug);
  const others = [...onlineLocations.slice(at + 1), ...onlineLocations.slice(0, at)];
  const cluster = CLUSTERS.find((c) => c.includes(slug)) || [];
  const close = others.filter((l) => cluster.includes(l.slug));
  const sameState = others.filter((l) => content[l.slug].state === me.state);
  const sameRegion = others.filter((l) => content[l.slug].state !== me.state && content[l.slug].region === me.region);
  return [...new Set([...close, ...sameState, ...sameRegion])].slice(0, max);
}

function getLocationContent(slug) {
  const c = content[slug];
  return {
    ...c,
    focus: c.focus.map((f) => ({ ...f, service: SERVICE_KEYS[f.service] || f.service })),
    nearby: nearbyFor(slug),
  };
}

module.exports = { getLocationContent, locationContent: content };
