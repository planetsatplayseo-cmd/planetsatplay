# Planets At Play – Node.js website

Rebuild of **planetsatplay.in** (Alka Chaturvedi, Vedic astrologer, Andheri East, Mumbai) in **Node.js + Express + EJS**, with the same look as the original Elementor site and full technical, on-page and local SEO.

## Quick start

```bash
npm install          # also downloads the original images from planetsatplay.in into public/images
cp .env.example .env # edit values
npm start            # http://localhost:3000 
npm test             # checks every page: status, title, description, canonical, H1, JSON-LD, redirects, form
```

If any image fails to download, run `npm run fetch-assets` again, or copy it from the WordPress `wp-content/uploads` folder into `public/images/` (zodiac icons go in `public/images/zodiac/`).

## Pages (all with trailing slashes, same URLs as the WordPress site)

| URL | Page |
|---|---|
| `/` | Home – hero slider, ticker, about, destiny, services, trust, pricing, zodiac, CTA |
| `/about/` | About Alka Chaturvedi, What We Do, FAQ |
| `/services/` | All services + pricing + FAQ | 
| `/birth-chart-reading/` `/forecast/` `/matching-of-horoscope/` `/muhurat/` | Service detail pages |
| `/zodiac-signs/` + 12 sign pages (`/zodiac-signs/aries/` …) | New SEO content hub |
| `/reviews/` | Reviews (was a dead `#` link on the old site) |
| `/contact/` | Contact details, enquiry form, Google Map |
| `/privacy-policy/` `/terms-and-conditions/` `/sitemap/` | Legal + HTML sitemap |
| `/thank-you/` | Form confirmation (noindex) |
| `/sitemap.xml` `/robots.txt` `/site.webmanifest` `/llms.txt` | SEO / AI-search files |

## Editing content

- Business details, phone, address, social links, stats → `config/site.js`
- Services, FAQs, pricing, zodiac text → `data/content.js`
- Testimonials → `data/reviews.json` (only real reviews, format: `{"name":"…","location":"Andheri","rating":5,"text":"…","service":"Kundli Matching"}`)
- Templates → `views/`, styles → `public/css/style.css`, scripts → `public/js/main.js`

## Enquiries

All form submissions are saved to `data/enquiries/enquiries.jsonl`. Fill the `SMTP_*` values in `.env` to also receive them by email. The form has a honeypot and rate limiting against spam.

## Deploying

Any Node 18++ host works (VPS with PM2 + Nginx, Render, Railway, Hostinger Node, etc.).

```bash
NODE_ENV=production pm2 start server.js --name planetsatplay
```

Put Nginx/Cloudflare in front for HTTPS. Keep `SITE_URL=https://planetsatplay.in`.

Fixes over the old site: removed the leftover "digital marketing – Get a Free Quote" form (replaced with a real astrology enquiry form), the stray "Edit Template" text, the `BALANNCE` typo, the "0+" counters, and the site-wide **noindex, nofollow** tag that was hiding the old site from Google.

See **SEO.md** for everything SEO-related and the off-site checklist.
