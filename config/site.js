/**
 * Central site configuration.
 * Business details (NAP = Name / Address / Phone) MUST stay identical everywhere
 * (website, Google Business Profile, Justdial, Sulekha, Facebook…) for local SEO.
 */
require('dotenv').config();

const site = {
  // The one public address, used for canonicals, the sitemap and schema. SITE_URL can override it,
  // but a *.vercel.app address is ignored so a Vercel copy can never present itself as the original.
  baseUrl: (
    process.env.SITE_URL && !/\.vercel\.app\/?$/i.test(process.env.SITE_URL) ? process.env.SITE_URL : 'https://planetsatplay.in'
  ).replace(/\/$/, ''),
  name: 'Planets At Play',
  legalName: 'Planets At Play – Alka Chaturvedi',
  astrologer: 'Alka Chaturvedi',
  // Training and membership, confirmed by the business in December 2026. Used on the pages, in schema and in llms.txt.
  credentials: {
    profession: 'Chartered Accountant',
    training: ['Bhavan’s, Mumbai', 'K.P. Stellar Institute, Chennai'],
    membership: 'Faculty of Astrological Studies, UK',
  },
  tagline: 'Unraveling The Mysteries of the Universe',
  defaultTitle: 'Astrologer in Mumbai | Alka Chaturvedi – Planets At Play',
  defaultDescription:
    'Alka Chaturvedi, Vedic astrologer in Andheri East, Mumbai: kundli reading, forecasts, kundli matching & muhurat. Online or in person. Call +91 98210 14802.',
  // Date the page content was last reviewed/updated. Used for sitemap <lastmod> and Article dateModified.
  // Update it whenever you change page copy.
  contentUpdated: '2026-12-24',
  // Date the online location pages (/astrologer-in-<city>/) were last changed. Used for their <lastmod>.
  locationsUpdated: '2026-12-24',
  locale: 'en_IN',
  lang: 'en-IN',
  themeColor: '#DB7117',

  phone: '+91 9821014802',
  phoneDisplay: '+91 98210 14802',
  phoneHref: 'tel:+919821014802',
  whatsapp: 'https://wa.me/919821014802?text=' + encodeURIComponent('Hello Planets At Play, I would like to book an astrology consultation.'),
  email: 'info@planetsatplay.in',

  address: {
    street: '501-502, OIA House, 470 Cardinal Gracious Road, Chakala',
    locality: 'Andheri East',
    city: 'Mumbai',
    region: 'Maharashtra',
    postalCode: '400099',
    country: 'IN',
    full: '501-502, OIA House, 470 Cardinal Gracious Road, Chakala, Andheri East, Mumbai – 400 099',
  },
  geo: { lat: 19.1121, lng: 72.8592 },
  mapEmbed:
    'https://www.google.com/maps?q=Planets+at+Play,+OIA+House,+Cardinal+Gracious+Road,+Chakala,+Andheri+East,+Mumbai&z=16&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Planets+at+Play+OIA+House+Andheri+East+Mumbai',

  // Paste your Google Business Profile "Write a review" link here (Google Business Profile → Ask for reviews)
  googleReviewUrl: process.env.GOOGLE_REVIEW_URL || '',

  social: {
    facebook: 'https://www.facebook.com/Planetsatplays/',
    instagram: 'https://www.instagram.com/planetsatplay/',
    youtube: 'https://www.youtube.com/@planetsatplay',
  },

  // Booking buttons open WhatsApp with a ready-made message. The Google Form (https://forms.gle/AfdcsFJqTrc3V1pd9)
  // asked visitors to sign in; once it is open to everyone, return its address here to switch back.
  bookingLink: (topic) => 'https://wa.me/919821014802?text=' + encodeURIComponent(
    `Hello Planets At Play, I would like to book ${topic ? `a consultation (${topic})` : 'a consultation'} with Alka Chaturvedi.`),

  areasServed: [
    'Mumbai', 'Andheri', 'Bandra', 'Powai', 'Goregaon', 'Borivali', 'Kandivali', 'Dadar',
    'Ghatkopar', 'Chembur', 'Mulund', 'Thane', 'Navi Mumbai', 'Vashi', 'Panvel',
  ],

  /**
   * About-page counters. Leave a value as null to hide it.
   * Only publish real, verifiable numbers.
   */
  stats: {
    years: 15,            // confirmed by the business, December 2026
    clients: null,        // e.g. 5000
    services: 10,         // number of astrology services offered (see aboutServices list)
    repeatPercent: null,  // e.g. 80
  },

  // Optional verification codes (Google Search Console / Bing Webmaster)
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || '',
    bing: process.env.BING_SITE_VERIFICATION || '',
  },
  gtmId: 'GTM-T634MZ4N', // Google tag container (holds the GA4 property); set to '' to switch tracking off

  images: {
    logo: '/images/planet-and-play1.png',
    favicon: '/images/FAV-300x300.jpg',
    ogDefault: '/images/About-Home.jpg',
  },
};

module.exports = site;
