/**
 * Structured data (JSON-LD) builders + page meta helper.
 * Validate output at https://validator.schema.org and https://search.google.com/test/rich-results
 */
const site = require('../config/site');
const { services, plans } = require('../data/content');

const abs = (p = '/') => (p.startsWith('http') ? p : site.baseUrl + p);
const BUSINESS_ID = abs('/#business');
const PERSON_ID = abs('/#alka-chaturvedi');
const WEBSITE_ID = abs('/#website');

// Cities are typed City; neighbourhoods (Andheri, Bandra, Vashi…) are Places inside their city.
const CITIES = ['Mumbai', 'Thane', 'Navi Mumbai', 'Panvel'];
function areaServed() {
  return site.areasServed.map((n) =>
    CITIES.includes(n)
      ? { '@type': 'City', name: n }
      : { '@type': 'Place', name: n, containedInPlace: { '@type': 'City', name: n === 'Vashi' ? 'Navi Mumbai' : 'Mumbai' } }
  );
}

function business() {
  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: site.name,
    alternateName: site.legalName,
    description: site.defaultDescription,
    url: abs('/'),
    logo: abs(site.images.logo),
    image: [abs(site.images.ogDefault), abs('/images/about-new.png')],
    telephone: site.phone.replace(/\s/g, ''),
    email: site.email,
    priceRange: '₹2500 – ₹11000',
    currenciesAccepted: 'INR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: `${site.address.locality}, ${site.address.city}`,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapLink,
    areaServed: areaServed(),
    knowsLanguage: ['en', 'hi', 'mr'],
    slogan: site.tagline,
    founder: { '@id': PERSON_ID },
    employee: { '@id': PERSON_ID },
    sameAs: Object.values(site.social),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.phone.replace(/\s/g, ''),
      email: site.email,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
    knowsAbout: ['Vedic Astrology', 'Kundli Matching', 'Horoscope', 'Muhurat', 'Vastu Shastra', 'Numerology', 'Tarot Reading', 'Palm Reading'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Astrology Consultation Plans',
      itemListElement: plans.map((p) => ({
        '@type': 'Offer',
        name: p.name,
        description: p.features.join(', '),
        price: p.price,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: abs('/#pricing'),
      })),
    },
  };
}

function person() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.astrologer,
    jobTitle: 'Vedic Astrologer & Astrology Consultant',
    description: `${site.astrologer} is a Vedic astrologer with ${site.stats.years} years of practice and a chartered accountant. Born and raised in Delhi, she practises at Planets At Play in Andheri East, Mumbai, and consults online across India.`,
    alumniOf: site.credentials.training.map((name) => ({ '@type': 'EducationalOrganization', name })),
    memberOf: { '@type': 'Organization', name: 'Faculty of Astrological Studies' },
    birthPlace: { '@type': 'City', name: 'Delhi' },
    knowsLanguage: ['en', 'hi', 'mr'],
    hasOccupation: [
      { '@type': 'Occupation', name: 'Astrologer', occupationLocation: { '@type': 'City', name: 'Mumbai' } },
      { '@type': 'Occupation', name: 'Chartered Accountant' },
    ],
    worksFor: { '@id': BUSINESS_ID },
    image: abs('/images/About-Home.jpg'),
    url: abs('/about/'),
    sameAs: Object.values(site.social),
    knowsAbout: ['Vedic Astrology', 'Numerology', 'Birth Chart Interpretation', 'Planetary Remedies'],
    address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  };
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: abs('/'),
    name: site.name,
    inLanguage: site.lang,
    publisher: { '@id': BUSINESS_ID },
  };
}

function breadcrumb(crumbs) {
  return {
    '@type': 'BreadcrumbList',
    '@id': abs(crumbs[crumbs.length - 1].path) + '#breadcrumb',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

function webPage({ path, title, description, type = 'WebPage', image, dateModified }) {
  return {
    '@type': type,
    '@id': abs(path) + '#webpage',
    url: abs(path),
    name: title,
    description,
    inLanguage: site.lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    primaryImageOfPage: image ? { '@type': 'ImageObject', url: abs(image) } : undefined,
    breadcrumb: { '@id': abs(path) + '#breadcrumb' },
    dateModified: dateModified || site.contentUpdated,
    // Voice assistants (VEO / AEO): the H1 and FAQ answers are the parts suitable to be read aloud.
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.faq__answer'] },
  };
}

function faqPage(faqs, path) {
  return {
    '@type': 'FAQPage',
    ...(path ? { '@id': abs(path) + '#faq', isPartOf: { '@id': abs(path) + '#webpage' } } : {}),
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

function serviceSchema(svc) {
  return {
    '@type': 'Service',
    '@id': abs(`/${svc.slug}/`) + '#service',
    name: svc.name,
    serviceType: svc.name,
    description: svc.description,
    image: abs(svc.image),
    url: abs(`/${svc.slug}/`),
    provider: { '@id': BUSINESS_ID },
    areaServed: areaServed(),
    availableChannel: [
      { '@type': 'ServiceChannel', serviceLocation: { '@id': BUSINESS_ID }, name: 'In-person at Andheri East office' },
      { '@type': 'ServiceChannel', name: 'Phone / Video call', servicePhone: site.phone.replace(/\s/g, '') },
    ],
  };
}

function onlineLocationServiceSchema({ path, city, description }) {
  return {
    '@type': 'Service',
    '@id': abs(path) + '#service',
    name: `Online Vedic astrology consultation in ${city}`,
    serviceType: 'Online Vedic astrology consultation',
    description,
    url: abs(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: city },
    availableChannel: {
      '@type': 'ServiceChannel',
      name: 'Phone or video consultation',
      servicePhone: site.phone.replace(/\s/g, ''),
    },
  };
}

/** Mumbai area page: the service is at the Andheri East office or online; the area is only where clients come from. */
function mumbaiAreaServiceSchema({ path, area, description }) {
  return {
    '@type': 'Service',
    '@id': abs(path) + '#service',
    name: `Vedic astrology consultation for ${area}`,
    serviceType: 'Vedic astrology consultation',
    description,
    url: abs(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'Place', name: area, containedInPlace: { '@type': 'City', name: 'Mumbai' } },
    availableChannel: [
      { '@type': 'ServiceChannel', serviceLocation: { '@id': BUSINESS_ID }, name: 'In-person at Andheri East office' },
      { '@type': 'ServiceChannel', name: 'Phone / Video call', servicePhone: site.phone.replace(/\s/g, '') },
    ],
  };
}

function servicesList() {
  return {
    '@type': 'ItemList',
    name: 'Our Astrological Services',
    itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/${s.slug}/`), name: s.name })),
  };
}

function article({ path, headline, description, image }) {
  return {
    '@type': 'Article',
    headline,
    description,
    image: image ? abs(image) : undefined,
    author: { '@id': PERSON_ID },
    publisher: { '@id': BUSINESS_ID },
    mainEntityOfPage: { '@id': abs(path) + '#webpage' },
    datePublished: site.contentUpdated,
    dateModified: site.contentUpdated,
    inLanguage: site.lang,
  };
}

/** Wrap a list of nodes in one @graph. Global nodes are always included. */
function graph(nodes) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [website(), business(), person(), ...nodes.filter(Boolean)],
  }).replace(/</g, '\\u003c');
}

/**
 * Build the `meta` object every view receives.
 */
function meta({ path, title, description, keywords, image, type = 'website', noindex = false, crumbs, schema = [], pageType = 'WebPage', dateModified }) {
  const t = title || site.defaultTitle;
  const d = description || site.defaultDescription;
  const img = abs(image || site.images.ogDefault);
  const allCrumbs = crumbs ? [{ name: 'Home', path: '/' }, ...crumbs] : null;
  const pageNodes = [
    webPage({ path, title: t, description: d, image, type: pageType, dateModified }),
    allCrumbs ? breadcrumb(allCrumbs) : breadcrumb([{ name: 'Home', path: '/' }]),
    ...schema,
  ];
  return {
    title: t,
    description: d,
    keywords,
    canonical: abs(path),
    image: img,
    type,
    robots: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    crumbs: allCrumbs,
    jsonld: graph(pageNodes),
  };
}

module.exports = { meta, abs, faqPage, serviceSchema, onlineLocationServiceSchema, mumbaiAreaServiceSchema, servicesList, article };
