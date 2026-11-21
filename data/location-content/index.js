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
};

// Fail fast at boot if a city is added to data/locations.js without its own content.
const missing = onlineLocations.filter((l) => !content[l.slug]).map((l) => l.city);
if (missing.length) throw new Error(`Missing location content for: ${missing.join(', ')}`);

const SERVICE_KEYS = { b: 'birth-chart-reading', f: 'forecast', m: 'matching-of-horoscope', u: 'muhurat' };

function nearbyFor(slug, max = 6) {
  const me = content[slug];
  const others = onlineLocations.filter((l) => l.slug !== slug);
  const sameState = others.filter((l) => content[l.slug].state === me.state);
  const sameRegion = others.filter((l) => content[l.slug].state !== me.state && content[l.slug].region === me.region);
  return [...sameState, ...sameRegion].slice(0, max);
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
