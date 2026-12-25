require('dotenv').config();
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
const compression = require('compression');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const site = require('./config/site');
const content = require('./data/content');
const faqData = require('./data/faqs');
const mumbaiAreas = require('./data/mumbai-areas');
const { locations, onlineLocations, metroLocations, topLocations, otherLocations } = require('./data/locations');
const cityDepth = { ...require('./data/metro-content'), ...require('./data/city-depth') };
const { getLocationContent } = require('./data/location-content');
const seo = require('./lib/seo');
const mailer = require('./lib/mailer');

const app = express();
const PORT = process.env.PORT || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
// lastmod / dateModified: the date the page content last changed (set in config/site.js), not the deploy date.
const CONTENT_DATE = site.contentUpdated;
const LOCATIONS_DATE = site.locationsUpdated || site.contentUpdated;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', 1);
app.disable('x-powered-by');

/* ---------- Security & performance ---------- */
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'default-src': ["'self'"],
        'script-src': ["'self'", "'unsafe-inline'", 'https://www.googletagmanager.com'],
        'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        'font-src': ["'self'", 'https://fonts.gstatic.com', 'data:'],
        'img-src': ["'self'", 'data:', 'https:'],
        'frame-src': ['https://www.google.com', 'https://maps.google.com', 'https://www.youtube.com'],
        'connect-src': ["'self'", 'https://www.google-analytics.com', 'https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.googletagmanager.com'],
        'form-action': ["'self'"],
        'upgrade-insecure-requests': IS_PROD ? [] : null,
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);
app.use(compression());

/* ---------- Canonical URL enforcement (301s) ---------- */
app.use((req, res, next) => {
  // Vercel preview deployments (*.vercel.app previews) must never be indexed
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  // 0. The production *.vercel.app address is a duplicate of the real domain: send visitors and crawlers there.
  if (process.env.VERCEL_ENV === 'production' && /\.vercel\.app$/i.test(req.headers.host || '') && (req.method === 'GET' || req.method === 'HEAD')) {
    return res.redirect(301, site.baseUrl + req.originalUrl);
  }
  // 1. Force canonical host + https in production (e.g. www -> apex).
  //    On Vercel this is skipped – Vercel handles https and domain redirects itself.
  if (IS_PROD && !process.env.VERCEL && process.env.ENFORCE_CANONICAL_HOST !== 'false') {
    const canonicalHost = new URL(site.baseUrl).host;
    if (req.headers.host && (req.headers.host !== canonicalHost || req.protocol !== 'https')) {
      return res.redirect(301, site.baseUrl + req.originalUrl);
    }
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  const [p, q] = req.originalUrl.split('?');
  const hasExt = path.extname(p) !== '';
  let target = p;
  // 2. Lowercase URLs
  if (!hasExt && target !== target.toLowerCase()) target = target.toLowerCase();
  // 3. Collapse duplicate slashes
  target = target.replace(/\/{2,}/g, '/');
  // 4. Trailing slash (matches original WordPress URLs so existing backlinks keep working)
  if (!hasExt && !target.endsWith('/')) target += '/';
  if (target !== p) return res.redirect(301, target + (q ? '?' + q : ''));
  next();
});

/* ---------- Static files with long cache ---------- */
app.use(
  express.static(path.join(__dirname, 'public'), {
    maxAge: IS_PROD ? '30d' : 0,
    setHeaders(res, filePath) {
      if (/\.(css|js)$/.test(filePath)) res.setHeader('Cache-Control', IS_PROD ? 'public, max-age=604800' : 'no-cache');
    },
  })
);
app.use(express.urlencoded({ extended: false, limit: '20kb' }));

/* ---------- Globals for all views ---------- */
// Hash of the CSS + JS contents. (File dates are all identical on Vercel, so they cannot be used to bust caches.)
const cssVersion = (() => {
  try {
    const hash = crypto.createHash('sha1');
    ['public/css/style.css', 'public/js/main.js'].forEach((f) => hash.update(fs.readFileSync(path.join(__dirname, f))));
    return hash.digest('hex').slice(0, 10);
  } catch { return '1'; }
})();
// /images/a.jpg.jpeg -> /images/a.webp. The smoke test checks that every WebP the pages refer to exists.
const webp = (src) => src.replace(/(\.(png|jpe?g))+$/i, '.webp');
app.use((req, res, next) => {
  res.locals.site = site;
  res.locals.mumbaiAreas = mumbaiAreas;
  res.locals.services = content.services;
  res.locals.coreServices = content.coreServices;
  res.locals.currentPath = req.path;
  res.locals.year = new Date().getFullYear();
  res.locals.assetV = cssVersion;
  res.locals.webp = webp;
  res.locals.footerMetros = metroLocations;
  next();
});

/* ---------- Old WordPress URLs -> new (keep link equity) ---------- */
const legacy = {
  '/home/': '/',
  '/about-us/': '/about/',
  '/contact-us/': '/contact/',
  '/review/': '/reviews/',
  '/testimonials/': '/reviews/',
  '/kundli-matching/': '/matching-of-horoscope/',
  '/kundali-matching/': '/matching-of-horoscope/',
  '/career-astrology/': '/career-prediction-astrology/',
  '/vastu-consultant/': '/vastu-consultant-in-mumbai/',
  '/vastu-consultant-in-india/': '/vastu-consultant-in-mumbai/',
  '/horoscope-matching/': '/matching-of-horoscope/',
  '/zodiac/': '/zodiac-signs/',
};
app.get(Object.keys(legacy), (req, res) => res.redirect(301, legacy[req.path]));
app.get(['/wp-admin/', '/wp-login.php', '/xmlrpc.php', '/feed/', '/comments/feed/'], (req, res) => res.redirect(301, '/'));

/* ---------- Pages ---------- */
// The About portrait is downloaded by `npm run fetch-assets`; fall back to an existing image if it is missing.
const ABOUT_IMAGE = fs.existsSync(path.join(__dirname, 'public/images/pic-33.png'))
  ? { src: '/images/pic-33.png', width: 560, height: 560 }
  : { src: '/images/about-new.png', width: 500, height: 483 };

const { services, homeFaqs, zodiac } = content;

app.get('/', (req, res) => {
  res.render('pages/home', {
    meta: seo.meta({
      path: '/',
      title: 'Astrologer in Mumbai | Alka Chaturvedi – Planets At Play',
      description:
        'Alka Chaturvedi, Vedic astrologer in Mumbai with 15 years of practice: kundli reading, marriage matching and muhurat in Andheri East or online. +91 98210 14802.',
      keywords: 'astrologer in Mumbai, Vedic astrologer in Mumbai, astrologer in Andheri East, kundli reading Mumbai, horoscope matching, muhurat, Alka Chaturvedi',
      image: '/images/banner_new_1.png',
      schema: [seo.servicesList(), seo.faqPage(homeFaqs, '/')],
    }),
    ...content,
    metroLocations,
    cityCount: locations.length,
    onlineFee: `₹${content.plans[0].price.toLocaleString('en-IN')}`,
    faqs: homeFaqs,
  });
});

app.get('/about/', (req, res) => {
  res.render('pages/about', {
    meta: seo.meta({
      path: '/about/',
      title: 'About Alka Chaturvedi | Vedic Astrologer in Mumbai',
      description:
        'About Alka Chaturvedi: 15 years in Vedic astrology, trained at Bhavan’s Mumbai and the K.P. Stellar Institute Chennai, and a chartered accountant by profession.',
      keywords: 'Alka Chaturvedi astrologer, about Planets At Play, Vedic astrologer Mumbai, numerology Mumbai',
      image: '/images/About-Home.jpg',
      pageType: 'AboutPage',
      crumbs: [{ name: 'About Us', path: '/about/' }],
      schema: [seo.faqPage(faqData.about, '/about/')],
    }),
    ...content,
    aboutImage: ABOUT_IMAGE,
    faqs: faqData.about,
    faqHeading: 'About Alka Chaturvedi – FAQs',
  });
});

app.get('/services/', (req, res) => {
  res.render('pages/services', {
    meta: seo.meta({
      path: '/services/',
      title: 'Astrology Services in Mumbai | Kundli, Matching & Muhurat',
      description:
        'Astrology services in Mumbai by Alka Chaturvedi: birth chart, forecast, kundali matching, muhurat, career, relationships, overseas travel and Vastu.',
      keywords: 'astrology services Mumbai, kundli reading, horoscope matching, muhurat consultation, Vedic astrologer',
      image: '/images/birth-chart-reding.jpg.jpeg',
      pageType: 'CollectionPage',
      crumbs: [{ name: 'Services', path: '/services/' }],
      schema: [seo.servicesList(), seo.faqPage(faqData.servicesPage, '/services/')],
    }),
    ...content,
    faqs: faqData.servicesPage,
    faqHeading: 'Astrology Services – FAQs',
  });
});

services.forEach((svc) => {
  app.get(`/${svc.slug}/`, (req, res) => {
    res.render('pages/service', {
      svc,
      // The next six services, wrapping round, so every service page is linked from several others.
      others: [...services.slice(services.indexOf(svc) + 1), ...services.slice(0, services.indexOf(svc))].slice(0, 6),
      meta: seo.meta({
        path: `/${svc.slug}/`,
        title: svc.title,
        description: svc.description,
        keywords: svc.keywords,
        image: svc.pageImage,
        crumbs: [{ name: 'Services', path: '/services/' }, { name: svc.name, path: `/${svc.slug}/` }],
        schema: [seo.serviceSchema(svc), seo.faqPage(faqData.serviceFaqs[svc.slug], `/${svc.slug}/`)],
      }),
      ...content,
      faqs: faqData.serviceFaqs[svc.slug],
      faqHeading: `${svc.name} – FAQs`,
    });
  });
});

app.get('/astrologers-in-india/', (req, res) => {
  const itemList = {
    '@type': 'ItemList',
    name: 'Online astrology consultations by city',
    itemListElement: locations.map((location, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: location.city,
      url: seo.abs(location.slug === 'mumbai' ? '/' : `/astrologer-in-${location.slug}/`),
    })),
  };
  res.render('pages/location-index', {
    topLocations,
    otherLocations,
    meta: seo.meta({
      path: '/astrologers-in-india/',
      title: `Online Astrologers in India – Consult from ${locations.length} Cities`,
      description: `Looking for online astrologers in India? Consult Alka Chaturvedi by phone or video from ${locations.length} cities. Planets At Play is based in Andheri East, Mumbai.`,
      keywords: 'online astrologer India, online astrology consultation cities, Vedic astrologer online',
      pageType: 'CollectionPage',
      crumbs: [{ name: 'Online Consultations by City', path: '/astrologers-in-india/' }],
      schema: [itemList, seo.faqPage(faqData.locationIndex, '/astrologers-in-india/')],
    }),
    ...content,
    faqs: faqData.locationIndex,
    faqHeading: 'Online Consultations – FAQs',
  });
});

// Mumbai areas: clients can visit the one office in Andheri East (data/mumbai-areas.js).
mumbaiAreas.forEach((area) => {
  const pagePath = `/astrologer-in-${area.slug}/`;
  const fee = (name) => `₹${content.plans.find((p) => p.name === name).price.toLocaleString('en-IN')}`;
  const faqs = [
    ...area.faqs.map(([q, a]) => ({ q, a })),
    { q: `Who is the astrologer for ${area.area} consultations?`, a: `Alka Chaturvedi, a Vedic astrologer with ${site.stats.years} years of practice, who is also a chartered accountant.` },
    { q: `How much does an astrologer charge for a consultation from ${area.area}?`, a: `An online consultation is ${fee('Online Consultation Plan')}, a personal consultation is ${fee('Personal Consultation Plan')} and a written astrology package is ${fee('Written Astrology Package')}.` },
    { q: `Can I consult online from ${area.area} instead of travelling?`, a: 'Yes. Sessions are held by phone, Google Meet or Zoom, and the chart is prepared in the same way.' },
    { q: 'What should I bring to the consultation?', a: 'Bring your date, exact time and place of birth, any earlier chart you have, and your main question.' },
    { q: 'What if I do not know my exact birth time?', a: 'Look at your birth certificate or hospital record first. If the time is still uncertain, say so when you book, because some parts of the reading will be less precise.' },
    { q: `Which services can people in ${area.area} book?`, a: 'Birth chart reading, yearly forecast, kundali matching, muhurat, career and relationship guidance, overseas settlement and Vastu consultation.' },
    { q: 'Are the predictions guaranteed?', a: 'No. Astrology is offered as guidance, and nobody can honestly guarantee an outcome.' },
    { q: `How do I book an astrologer from ${area.area}?`, a: `Call ${site.phoneDisplay} or tap Book Consultation to send a WhatsApp message with your birth details and question.` },
  ];
  app.get(pagePath, (req, res) => {
    res.render('pages/mumbai-area', {
      area,
      nearAreas: area.near.map((slug) => mumbaiAreas.find((a) => a.slug === slug)),
      meta: seo.meta({
        path: pagePath,
        title: area.title,
        description: area.description,
        keywords: `astrologer in ${area.area}, Vedic astrologer near ${area.area}, kundali matching ${area.area}`,
        image: '/images/About-Home.jpg',
        crumbs: [{ name: `Astrologer in ${area.area}`, path: pagePath }],
        schema: [seo.mumbaiAreaServiceSchema({ path: pagePath, area: area.area, description: area.description }), seo.faqPage(faqs, pagePath)],
      }),
      ...content,
      faqs,
      faqHeading: `Astrologer in ${area.area} – FAQs`,
    });
  });
});

onlineLocations.forEach((location) => {
  const pagePath = `/astrologer-in-${location.slug}/`;
  const metro = cityDepth[location.slug];
  const description = metro ? metro.description :
    `Online astrologer for ${location.city}: consult Alka Chaturvedi by phone or video on kundli reading, marriage matching, career and muhurat.`;
  const commonFaqs = [
    {
      q: `Who is the astrologer available online in ${location.city}?`,
      a: `Alka Chaturvedi offers Vedic astrology consultations online for people in ${location.city}.`,
    },
    {
      q: `Where is the Planets At Play office for ${location.city} consultations?`,
      a: `Consultations for ${location.city} are online by phone or video. The only in-person office is at ${site.address.full}.`,
    },
    {
      q: `What astrology services can I book from ${location.city}?`,
      a: 'Consultations include birth-chart reading, horoscope forecasts, kundli matching for marriage and muhurat guidance.',
    },
    {
      q: `Can I consult Alka Chaturvedi online from ${location.city}?`,
      a: `Yes. Consultations are available by phone or video, so you can speak with Alka Chaturvedi from ${location.city} without travelling to Mumbai.`,
    },
    {
      q: 'What birth details do I need for a consultation?',
      a: 'Please share your date of birth, exact time of birth and place of birth. These details help prepare and interpret your birth chart.',
    },
    {
      q: 'What is included in a birth-chart reading?',
      a: 'A birth-chart consultation interprets your chart and can discuss areas such as career, relationships and personal decisions, based on the questions you bring.',
    },
    {
      q: 'What details are needed for kundli matching?',
      a: 'Kundli matching requires the date, exact time and place of birth for both partners.',
    },
    {
      q: 'Can I ask about career or relationship questions?',
      a: 'Yes. Consultations can cover questions about career, business, relationships, marriage and other areas addressed by the services offered.',
    },
    {
      q: 'Which languages are available for consultation?',
      a: 'Consultations are available in English, Hindi and Marathi.',
    },
    {
      q: `How do I book an online astrology consultation in ${location.city}?`,
      a: `Call ${site.phoneDisplay} or use the Book Consultation link on this page to enquire about an appointment.`,
    },
    {
      q: 'Are astrology predictions guaranteed?',
      a: 'No prediction can be guaranteed. Astrology consultations are offered as guidance for reflection and decision-making, not as a promise of specific outcomes.',
    },
    {
      q: 'Can I visit an astrologer in person in my city?',
      a: `In-person appointments are available only at the Planets At Play office in Andheri East, Mumbai. Consultations for ${location.city} are available remotely by phone or video.`,
    },
  ];
  // In-depth pages: the city's own questions first, then the most useful common ones, always 12 in total.
  const locationFaqs = metro
    ? [...metro.faqs, ...[0, 1, 3, 4, 9, 10, 8, 6].slice(0, 12 - metro.faqs.length).map((i) => commonFaqs[i])]
    : commonFaqs;
  const fullTitle = `Astrologer in ${location.city} – Online Phone & Video Consultation`;
  const title = fullTitle.length <= 60 ? fullTitle : fullTitle.replace('Online ', '');
  const cityContent = getLocationContent(location.slug);
  app.get(pagePath, (req, res) => {
    res.render('pages/home', {
      location,
      cityContent,
      metro,
      faqs: locationFaqs,
      meta: seo.meta({
        path: pagePath,
        title,
        description,
        keywords: `astrologer in ${location.city}, online astrologer in ${location.city}, Vedic astrologer ${location.city}, online kundli reading`,
        dateModified: LOCATIONS_DATE,
        crumbs: [
          { name: 'Online Consultations by City', path: '/astrologers-in-india/' },
          { name: `Astrologer in ${location.city}`, path: pagePath },
        ],
        schema: [
          seo.onlineLocationServiceSchema({ path: pagePath, city: location.city, description }),
          seo.faqPage(locationFaqs, pagePath),
        ],
      }),
      ...content,
      faqs: locationFaqs,
    });
  });
});

app.get('/zodiac-signs/', (req, res) => {
  res.render('pages/zodiac', {
    meta: seo.meta({
      path: '/zodiac-signs/',
      title: '12 Zodiac Signs: Dates, Traits & Ruling Planets',
      description:
        'Dates, elements, ruling planets, strengths and career tendencies of all 12 zodiac signs, Aries to Pisces, explained by Vedic astrologer Alka Chaturvedi.',
      keywords: 'zodiac signs dates, rashi, sun sign traits, Vedic astrology signs, zodiac compatibility',
      image: '/images/zodiac/Leo.png',
      pageType: 'CollectionPage',
      crumbs: [{ name: 'Zodiac Signs', path: '/zodiac-signs/' }],
      schema: [seo.faqPage(faqData.zodiacIndex, '/zodiac-signs/')],
    }),
    ...content,
    faqs: faqData.zodiacIndex,
    faqHeading: 'Zodiac Signs – FAQs',
  });
});

app.get('/zodiac-signs/:slug/', (req, res, next) => {
  const i = zodiac.findIndex((z) => z.slug === req.params.slug);
  if (i === -1) return next();
  const z = zodiac[i];
  const p = `/zodiac-signs/${z.slug}/`;
  const title = `${z.name} (${z.hindi} Rashi): Dates, Traits, Career & Remedies`;
  const description = `${z.name} (${z.dates}) is a ${z.element.toLowerCase()} sign ruled by ${z.ruler}. Personality, strengths, challenges, career and love guidance from Planets At Play.`;
  res.render('pages/zodiac-sign', {
    z,
    prev: zodiac[(i + 11) % 12],
    next: zodiac[(i + 1) % 12],
    meta: seo.meta({
      path: p,
      title,
      description,
      keywords: `${z.name} zodiac sign, ${z.hindi} rashi, ${z.name} traits, ${z.name} career, ${z.name} horoscope`,
      image: `/images/zodiac/${z.img}`,
      type: 'article',
      crumbs: [{ name: 'Zodiac Signs', path: '/zodiac-signs/' }, { name: z.name, path: p }],
      schema: [
        seo.article({ path: p, headline: `${z.name} Zodiac Sign: Traits, Career & Remedies`, description, image: `/images/zodiac/${z.img}` }),
        seo.faqPage(faqData.zodiacSigns[z.slug], p),
      ],
    }),
    ...content,
    faqs: faqData.zodiacSigns[z.slug],
    faqHeading: `${z.name} (${z.hindi} Rashi) – FAQs`,
  });
});

app.get('/reviews/', (req, res) => {
  res.render('pages/reviews', {
    reviews: loadReviews(),
    meta: seo.meta({
      path: '/reviews/',
      title: 'Client Reviews | Alka Chaturvedi, Astrologer in Mumbai',
      description:
        'Client reviews of astrology consultations with Alka Chaturvedi at Planets At Play, Andheri East, Mumbai. Consulted with her? Share your own experience.',
      keywords: 'Planets At Play reviews, Alka Chaturvedi reviews, astrologer Mumbai reviews',
      crumbs: [{ name: 'Reviews', path: '/reviews/' }],
      schema: [seo.faqPage(faqData.reviews, '/reviews/')],
    }),
    ...content,
    faqs: faqData.reviews,
    faqHeading: 'Client Reviews – FAQs',
  });
});

const contactMeta = () =>
  seo.meta({
    path: '/contact/',
    title: 'Contact Astrologer Alka Chaturvedi | Andheri East, Mumbai',
    description:
      'Contact astrologer Alka Chaturvedi at OIA House, Chakala, Andheri East, Mumbai 400099. Call +91 98210 14802 or email info@planetsatplay.in.',
    keywords: 'contact astrologer Mumbai, astrologer Andheri East address, book astrology consultation',
    pageType: 'ContactPage',
    crumbs: [{ name: 'Contact Us', path: '/contact/' }],
  });

app.get('/contact/', (req, res) => {
  res.render('pages/contact', { meta: contactMeta(), form: {}, errors: {}, ...content });
});

const formLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false });
app.post(['/contact/', '/contact'], formLimiter, async (req, res) => {
  const form = {
    name: (req.body.name || '').trim().slice(0, 100),
    email: (req.body.email || '').trim().slice(0, 150),
    phone: (req.body.phone || '').trim().slice(0, 20),
    service: (req.body.service || '').trim().slice(0, 80),
    dob: (req.body.dob || '').trim().slice(0, 20),
    tob: (req.body.tob || '').trim().slice(0, 20),
    pob: (req.body.pob || '').trim().slice(0, 100),
    message: (req.body.message || '').trim().slice(0, 2000),
    source: (req.body.source || '').trim().slice(0, 60),
  };
  // Honeypot – bots fill hidden "website" field
  if (req.body.website) return res.redirect(303, '/thank-you/');

  const errors = {};
  if (form.name.length < 2) errors.name = 'Please enter your name.';
  if (!/^[+\d][\d\s-]{7,}$/.test(form.phone)) errors.phone = 'Please enter a valid phone number.';
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Please enter a valid email.';

  if (Object.keys(errors).length) {
    return res.status(422).render('pages/contact', { meta: contactMeta(), form, errors, ...content });
  }
  try {
    await mailer.handleEnquiry(form, req.ip);
  } catch (e) {
    console.error('Enquiry error:', e.message);
  }
  res.redirect(303, '/thank-you/');
});

app.get('/thank-you/', (req, res) => {
  res.render('pages/simple', {
    page: 'thank-you',
    meta: seo.meta({ path: '/thank-you/', title: 'Thank You | Planets At Play', description: 'Thank you for contacting Planets At Play. We will call you shortly to confirm your astrology consultation with Alka Chaturvedi.', noindex: true, crumbs: [{ name: 'Thank You', path: '/thank-you/' }] }),
  });
});

app.get('/privacy-policy/', (req, res) => {
  res.render('pages/simple', {
    page: 'privacy',
    meta: seo.meta({ path: '/privacy-policy/', title: 'Privacy Policy | Planets At Play', description: 'Privacy policy: how Planets At Play, Mumbai collects, uses and protects your personal details and birth details when you book an astrology consultation.', crumbs: [{ name: 'Privacy Policy', path: '/privacy-policy/' }], schema: [seo.faqPage(faqData.privacy, '/privacy-policy/')] }),
    faqs: faqData.privacy,
    faqHeading: 'Privacy – FAQs',
  });
});

app.get('/terms-and-conditions/', (req, res) => {
  res.render('pages/simple', {
    page: 'terms',
    meta: seo.meta({ path: '/terms-and-conditions/', title: 'Terms and Conditions | Planets At Play', description: 'Terms and conditions for astrology consultations and written reports from Planets At Play, Mumbai: fees, advance payment, rescheduling and refunds.', crumbs: [{ name: 'Terms & Conditions', path: '/terms-and-conditions/' }], schema: [seo.faqPage(faqData.terms, '/terms-and-conditions/')] }),
    faqs: faqData.terms,
    faqHeading: 'Terms & Conditions – FAQs',
  });
});

app.get('/sitemap/', (req, res) => {
  res.render('pages/html-sitemap', {
    meta: seo.meta({ path: '/sitemap/', title: 'Sitemap | Planets At Play – Astrologer in Mumbai', description: 'Sitemap of the Planets At Play website. Browse every page: astrology services, zodiac sign guides, reviews, contact details and policies.', crumbs: [{ name: 'Sitemap', path: '/sitemap/' }], schema: [seo.faqPage(faqData.htmlSitemap, '/sitemap/')] }),
    ...content,
    locations,
    faqs: faqData.htmlSitemap,
    faqHeading: 'Using This Website – FAQs',
  });
});

/* ---------- SEO files ---------- */
// Sitemap URLs, grouped by section. Every URL carries its own accurate <lastmod> — Google uses lastmod (and ignores changefreq/priority),
// but only trusts it when it reflects real content changes, so dates come from config/site.js, not the deploy time.
const SITEMAP_SECTIONS = {
  pages: () => [
    { loc: '/', priority: '1.0', changefreq: 'weekly', image: '/images/banner_new_1.png' },
    { loc: '/about/', priority: '0.8', changefreq: 'monthly', image: '/images/About-Home.jpg' },
    { loc: '/services/', priority: '0.9', changefreq: 'monthly' },
    ...services.map((s) => ({ loc: `/${s.slug}/`, priority: '0.9', changefreq: 'monthly', image: s.pageImage })),
    { loc: '/reviews/', priority: '0.7', changefreq: 'weekly' },
    { loc: '/contact/', priority: '0.8', changefreq: 'yearly' },
    { loc: '/sitemap/', priority: '0.3', changefreq: 'monthly' },
    { loc: '/privacy-policy/', priority: '0.2', changefreq: 'yearly' },
    { loc: '/terms-and-conditions/', priority: '0.2', changefreq: 'yearly' },
  ],
  locations: () => [
    ...mumbaiAreas.map((area) => ({ loc: `/astrologer-in-${area.slug}/`, priority: '0.8', changefreq: 'monthly', lastmod: LOCATIONS_DATE, image: '/images/About-Home.jpg' })),
    { loc: '/astrologers-in-india/', priority: '0.8', changefreq: 'monthly', lastmod: LOCATIONS_DATE },
    ...onlineLocations.map((location) => ({ loc: `/astrologer-in-${location.slug}/`, priority: '0.7', changefreq: 'monthly', lastmod: LOCATIONS_DATE })),
  ],
  zodiac: () => [
    { loc: '/zodiac-signs/', priority: '0.7', changefreq: 'monthly' },
    ...zodiac.map((z) => ({ loc: `/zodiac-signs/${z.slug}/`, priority: '0.6', changefreq: 'monthly', image: `/images/zodiac/${z.img}` })),
  ],
};
const sectionUrls = (name) => SITEMAP_SECTIONS[name]().map((u) => ({ ...u, lastmod: u.lastmod || CONTENT_DATE }));
const sitemapUrls = () => Object.keys(SITEMAP_SECTIONS).flatMap(sectionUrls);
const latest = (urls) => urls.map((u) => u.lastmod).sort().pop();

const xmlEscape = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function sendXml(res, xml, lastmod) {
  res
    .type('application/xml; charset=utf-8')
    .set('Cache-Control', 'public, max-age=3600')
    .set('Last-Modified', new Date(lastmod + 'T00:00:00Z').toUTCString())
    .send(xml);
}

// One flat sitemap with every indexable URL (the format Search Console shows most simply).
// Legacy WordPress/Yoast names serve the same file, so a sitemap already submitted in GSC keeps working.
app.get(['/sitemap.xml', '/sitemap_index.xml', '/page-sitemap.xml'], (req, res) => {
  const urls = sitemapUrls();
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    urls
      .map(
        (u) =>
          `  <url>\n    <loc>${xmlEscape(seo.abs(u.loc))}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>` +
          (u.image ? `\n    <image:image><image:loc>${xmlEscape(seo.abs(u.image))}</image:loc></image:image>` : '') +
          '\n  </url>'
      )
      .join('\n') +
    '\n</urlset>\n';
  sendXml(res, xml, latest(urls));
});

// Search engines and AI answer engines (GEO / AEO) are explicitly welcome; only the form thank-you page is excluded.
const AI_CRAWLERS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot',
  'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Bingbot', 'CCBot', 'Amazonbot', 'meta-externalagent'];
app.get('/robots.txt', (req, res) => {
  const allowIndex = process.env.ALLOW_INDEXING !== 'false' && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
  res.type('text/plain').send(
    allowIndex
      ? `User-agent: *\nAllow: /\nDisallow: /thank-you/\n\n` +
          AI_CRAWLERS.map((bot) => `User-agent: ${bot}\nAllow: /\nDisallow: /thank-you/\n`).join('\n') +
          `\nSitemap: ${seo.abs('/sitemap.xml')}\n`
      : 'User-agent: *\nDisallow: /\n'
  );
});

app.get('/site.webmanifest', (req, res) => {
  res.type('application/manifest+json').json({
    name: site.legalName,
    short_name: site.name,
    start_url: '/',
    display: 'standalone',
    background_color: '#F8FAFC',
    theme_color: site.themeColor,
    id: '/',
    scope: '/',
    lang: site.lang,
    dir: 'ltr',
    description: site.defaultDescription,
    categories: ['lifestyle', 'personalization'],
    icons: [{ src: site.images.favicon, sizes: '300x300', type: 'image/jpeg', purpose: 'any' }],
  });
});

// llms.txt – a plain-text brief for AI answer engines (ChatGPT, Perplexity, Gemini, Claude): GEO / AI SEO.
// Includes the business facts, every service with its summary, and the key Q&As, all generated from site data.
app.get('/llms.txt', (req, res) => {
  const qa = (list) => list.map((f) => `- Q: ${f.q}\n  A: ${f.a}`).join('\n');
  res.type('text/plain').send(
    `# ${site.legalName}\n\n> ${site.defaultDescription}\n\n` +
      `## Key facts\n` +
      `- Astrologer: ${site.astrologer} (Vedic astrology / Jyotish; chartered accountant by profession; born and raised in Delhi, practises in Mumbai)\n- Experience: ${site.stats.years} years\n- Training: ${site.credentials.training.join('; ')}\n- Member: ${site.credentials.membership}\n- Address: ${site.address.full}\n- Phone / WhatsApp: ${site.phoneDisplay}\n- Email: ${site.email}\n` +
      `- Consultation modes: in person (Andheri East, Mumbai), telephone, Google Meet, Zoom\n- Languages: English, Hindi, Marathi\n` +
      `- Consultation plans: ${content.plans.map((p) => `${p.name} ₹${p.price}`).join('; ')}\n` +
      `- In-person consultations: ${site.address.locality}, ${site.address.city}\n` +
      `- Mumbai areas (visit the Andheri East office or consult online): ${mumbaiAreas.map((a) => a.area).join(', ')}\n` +
      `- Online consultation locations: ${locations.map((location) => location.city).join(', ')}\n\n` +
      `## Services\n` +
      services.map((s) => `- [${s.name}](${seo.abs(`/${s.slug}/`)}): ${s.description}`).join('\n') +
      `\n\n## Frequently asked questions\n${qa(homeFaqs)}\n` +
      services.map((s) => `\n### ${s.name}\n${qa(faqData.serviceFaqs[s.slug])}`).join('\n') +
      `\n\n### Fees & policies\n${qa(faqData.servicesPage.slice(2, 6))}\n${qa(faqData.terms.slice(3, 8))}\n` +
      `\n## Pages\n` +
      sitemapUrls().map((u) => `- ${seo.abs(u.loc)}`).join('\n') + '\n'
  );
});

app.get('/healthz', (req, res) => res.type('text/plain').send('ok'));

/* ---------- 404 & errors ---------- */
app.use((req, res) => {
  res.status(404).render('pages/simple', {
    page: '404',
    meta: seo.meta({ path: req.path, title: 'Page Not Found | Planets At Play', description: 'The page you are looking for could not be found.', noindex: true }),
  });
});
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).type('text/plain').send('Something went wrong. Please call +91 98210 14802.');
});

function loadReviews() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, 'data/reviews.json'), 'utf8')).filter((r) => r && r.name && r.text);
  } catch {
    return [];
  }
}

if (require.main === module) {
  app.listen(PORT, () => console.log(`Planets At Play running on http://localhost:${PORT}`));
}
module.exports = app;
