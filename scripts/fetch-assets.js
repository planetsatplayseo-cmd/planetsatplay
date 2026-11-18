#!/usr/bin/env node
/**
 * Downloads the original images from planetsatplay.in into /public/images.
 * Runs automatically after `npm install`; re-run any time with `npm run fetch-assets`.
 * Already-downloaded files are skipped.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const BASE = 'https://planetsatplay.in/wp-content/uploads/';
const OUT = path.join(__dirname, '..', 'public', 'images');
const quiet = process.argv.includes('--quiet');

const files = [
  '2022/05/planet-and-play1.png',
  '2026/07/FAV-300x300.jpg',
  '2026/07/banner_new_1.png',
  '2026/07/banner-new-21.jpg',
  '2026/07/about-new.png',
  '2026/07/anime_circle1.png',
  '2026/07/birth-chart-reding.jpg.jpeg',
  '2026/07/horodcope.jpg.jpeg',
  '2026/07/matching-of-horoscope.jpg',
  '2026/07/shadi-muhurat.jpg',
  '2026/07/review.png',
  '2026/07/trusted.png',
  '2026/07/100-true.png',
  '2026/07/About-Home.jpg',
  '2022/05/pic-33.png',
  '2026/07/photo-1.jpg.jpeg',
  '2026/07/photo-2.jpg.jpeg',
  '2026/07/photo-3.jpg.jpeg',
  '2026/07/photo-4.jpg.jpeg',
  '2026/07/banner.jpg',
  '2022/05/pic-21646564.png',
  ...['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio-1024x751-1', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'].map(
    (z) => ['2026/07/' + z + '.png', 'zodiac']
  ),
];

function get(url, dest, redirects = 0) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (asset-sync)' }, timeout: 20000 }, (res) => {
        if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location && redirects < 3) {
          res.resume();
          return resolve(get(new URL(res.headers.location, url).href, dest, redirects + 1));
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error('HTTP ' + res.statusCode));
        }
        const tmp = dest + '.part';
        const ws = fs.createWriteStream(tmp);
        res.pipe(ws);
        ws.on('finish', () => ws.close(() => { fs.renameSync(tmp, dest); resolve(); }));
        ws.on('error', reject);
      })
      .on('timeout', function () { this.destroy(new Error('timeout')); })
      .on('error', reject);
  });
}

(async () => {
  let ok = 0, skipped = 0, failed = 0;
  for (const entry of files) {
    const [rel, sub] = Array.isArray(entry) ? entry : [entry, ''];
    const dir = path.join(OUT, sub);
    fs.mkdirSync(dir, { recursive: true });
    const dest = path.join(dir, path.basename(rel));
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { skipped++; continue; }
    try {
      await get(BASE + rel, dest);
      ok++;
      if (!quiet) console.log('✓', rel);
    } catch (e) {
      failed++;
      if (!quiet) console.warn('✗', rel, '-', e.message);
    }
  }
  console.log(`[fetch-assets] downloaded ${ok}, already present ${skipped}, failed ${failed}`);
  if (failed && !quiet) console.log('Tip: copy any missing images from the WordPress uploads folder into public/images/.');
})();
