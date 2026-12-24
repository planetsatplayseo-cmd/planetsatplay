/**
 * All page copy lives here so it can be edited without touching templates.
 */

const faqs = [
  {
    q: 'What is Vedic Astrology?',
    a: 'Vedic astrology (Jyotish) is the ancient Indian system of astrology that studies the positions of the planets, the Moon’s nakshatra and the twelve houses at the exact moment of your birth to understand your nature, life patterns and the timing of important events.',
  },
  {
    q: 'How accurate is a Vedic astrology reading?',
    a: 'Accuracy depends mainly on correct birth details (especially the birth time) and on the experience of the astrologer. Astrology works best as a guide for reflection and well-timed decisions rather than as a promise of certainty.',
  },
  {
    q: 'What details are required for a consultation?',
    a: 'Your date of birth, exact time of birth and place of birth. For kundli matching we need the same details for both partners.',
  },
  {
    q: 'Do you offer online astrology consultations?',
    a: 'Yes. Consultations are available over a phone call or video call (Google Meet / Zoom), so you can consult Alka Chaturvedi from anywhere in India or abroad.',
  },
  {
    q: 'Can astrology help with career guidance?',
    a: 'Yes. Many clients use their birth chart to understand natural career strengths, suitable fields, business opportunities and favourable periods for job changes or major decisions.',
  },
  {
    q: 'Do you provide Kundli Matching for marriage?',
    a: 'Yes. We provide detailed kundli (horoscope) matching for marriage using traditional Vedic principles — Guna Milan, Mangal Dosha and a full comparison of both birth charts.',
  },
  {
    q: 'Which areas do you serve?',
    a: 'Our office is in Chakala, Andheri East, and we regularly serve clients from Mumbai, Andheri, Bandra, Powai, Goregaon, Borivali, Kandivali, Dadar, Ghatkopar, Chembur, Mulund, Thane, Navi Mumbai, Vashi and Panvel — plus online clients worldwide.',
  },
];

const homeFaqs = [
  {
    q: 'Who is the astrologer at Planets At Play in Mumbai?',
    a: 'Alka Chaturvedi, a Vedic astrologer with 15 years of practice, consults at Planets At Play in Chakala, Andheri East, Mumbai. She trained at Bhavan’s, Mumbai and the K.P. Stellar Institute, Chennai.',
  },
  {
    q: 'Where can I consult an astrologer in Mumbai?',
    a: 'Planets At Play is at 501-502, OIA House, 470 Cardinal Gracious Road, Chakala, Andheri East, Mumbai 400099. Call +91 98210 14802 to enquire or plan a visit.',
  },
  {
    q: 'What astrology services are available at Planets At Play?',
    a: 'Consultations include birth-chart reading, horoscope forecasts, kundli matching for marriage and muhurat guidance.',
  },
  {
    q: 'Can I consult Alka Chaturvedi online?',
    a: 'Yes. Consultations are available by phone or video call, so you can speak with Alka Chaturvedi without visiting the Andheri East office.',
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
    q: 'How much does an astrologer in Mumbai charge at Planets At Play?',
    a: 'An online consultation by phone, Google Meet or Zoom is ₹2,500. A personal one-on-one consultation is ₹5,100. A detailed written astrology report is ₹11,000. Fees are one-time.',
  },
  {
    q: 'Who is the best astrologer in Mumbai?',
    a: 'There is no official ranking, so compare astrologers on who actually reads your chart, clear fees, real reviews and honest limits. Alka Chaturvedi has 15 years of practice in Vedic astrology, is a member of the Faculty of Astrological Studies, UK, and reads every chart personally.',
  },
  {
    q: 'Can I consult from outside Mumbai?',
    a: 'Yes. Phone and video consultations are available for clients in other cities and locations.',
  },
  {
    q: 'Which languages are available for consultation?',
    a: 'Consultations are available in English, Hindi and Marathi.',
  },
  {
    q: 'How do I book an appointment with an astrologer in Mumbai?',
    a: 'Call or WhatsApp +91 98210 14802, or use the Book Consultation link on this page. In-person appointments are at OIA House, Cardinal Gracious Road, Chakala, Andheri East, Mumbai.',
  },
  {
    q: 'Are astrology predictions guaranteed?',
    a: 'No prediction can be guaranteed. Astrology consultations are offered as guidance for reflection and decision-making, not as a promise of specific outcomes.',
  },
];

// "What can an astrologer in Mumbai help you with?" cards on the home page
const homeTopics = [
  { title: 'Marriage and kundli matching', text: 'Guna Milan is the first step. Both full charts are then compared, including Mangal Dosha, the seventh house and the dashas that run after the wedding.', href: '/matching-of-horoscope/', link: 'Kundali matching' },
  { title: 'Career and job changes', text: 'A resignation, a promotion that has stalled, an offer in another city. The tenth house and your current dasha help you judge the timing.', href: '/career-prediction-astrology/', link: 'Career prediction' },
  { title: 'Business and partnerships', text: 'Starting up, expanding or taking on a partner. Alka Chaturvedi is also a chartered accountant, so you can talk business in plain terms.', href: '/birth-chart-reading/', link: 'Birth chart reading' },
  { title: 'Moving into a new home', text: 'In Mumbai, possession dates rarely wait. Shortlist a griha pravesh or registration muhurat that fits both the panchang and your builder.', href: '/muhurat/', link: 'Muhurat guidance' },
  { title: 'Relationships and family', text: 'Delays in marriage, differences at home, worries about a child’s direction. A reading looks at the pattern and at when it is likely to ease.', href: '/relationship-guidance/', link: 'Relationship guidance' },
  { title: 'The year ahead', text: 'An annual forecast follows your dasha and the main transits, so you can plan the stronger months and go carefully in the others.', href: '/forecast/', link: 'Yearly forecast' },
];

// "How to choose the best astrologer in Mumbai" checklist on the home page
const homeChecks = [
  { title: 'You know who will read your chart.', text: 'Look for a named person with a real background, not only a brand or an app.' },
  { title: 'They ask for your exact birth time.', text: 'A personal reading without it is guesswork.' },
  { title: 'Fees are clear before you pay.', text: 'Ours are published on this page: ₹2,500, ₹5,100 and ₹11,000.' },
  { title: 'They do not frighten you.', text: 'Walk away from anyone who predicts disaster and then sells an expensive puja to prevent it.' },
  { title: 'They do not guarantee results.', text: 'Astrology is guidance. It does not replace a doctor, a lawyer or a financial adviser.' },
  { title: 'You can check the address.', text: 'Planets At Play is at OIA House, Cardinal Gracious Road, Chakala, Andheri East.' },
];

const coreServices = [
  {
    slug: 'birth-chart-reading',
    name: 'Birth Chart Reading',
    short: 'Discover your personality, purpose, strengths, and challenges.',
    image: '/images/birth-chart-reding.jpg.jpeg',
    pageImage: '/images/photo-3.jpg.jpeg',
    title: 'Birth Chart (Kundli) Reading in Mumbai | Alka Chaturvedi',
    description:
      'Vedic birth chart (kundli) reading in Andheri East, Mumbai & online. Understand your personality, career, relationships and life path with Alka Chaturvedi.',
    keywords: 'birth chart reading Mumbai, kundli reading, natal chart, janam kundli analysis, Vedic astrologer Andheri',
    eyebrow: 'Unlock the Secrets of Your Birth Chart',
    h1: 'Birth Chart Reading in Mumbai',
    h2: 'Discover What Your Birth Chart Can Reveal',
    intro: [
      'Your birth chart is a personalised snapshot of the sky at the exact time and place you were born. In Vedic astrology it describes your personality, emotions, strengths, relationships, career direction and the patterns that repeat through your life.',
      'At Planets At Play, Alka Chaturvedi studies your natal chart in detail to help you make clearer choices about career, relationships, business and personal growth. A birth chart is not a fixed verdict — it is a map of your natural tendencies and the timing that supports them.',
      'Every planet has a role: the Sun shows identity, the Moon your emotions, Mercury your thinking and communication, Venus love and harmony, Mars drive and courage, and Saturn responsibility and long-term lessons. The twelve houses cover areas such as family, education, money, career, marriage, health, travel and spirituality.',
    ],
    highlightsTitle: 'What Your Birth Chart Reveals',
    highlights: [
      ['Core Personality (Sun Sign)', 'Your true nature, identity and the way you shine.'],
      ['Emotional World (Moon Sign)', 'Your feelings, intuition and emotional needs.'],
      ['Outer Expression (Ascendant)', 'How others see you and how you approach new experiences.'],
      ['Communication Style (Mercury)', 'How you think, learn and express yourself.'],
      ['Love & Relationships (Venus)', 'Your romantic nature, attraction patterns and partnership values.'],
      ['Drive & Ambition (Mars)', 'Your motivation, courage and way of taking action.'],
      ['Life Lessons (Saturn)', 'The challenges that help you grow into your full potential.'],
      ['Life Path & Purpose (Rahu / North Node)', 'The direction your growth is meant to take in this life.'],
    ],
    detailTitle: 'What Is a Birth Chart?',
    detail: [
      'A birth chart — also called a natal chart, janam kundli or kundali — maps the exact position of every planet at the moment of your birth. To prepare it we need your date, exact time and place of birth.',
      'A reading is especially useful before major decisions about career, marriage, business, family, property or finances, or whenever you feel stuck and want to understand why certain situations keep repeating.',
      'Each consultation is based on your individual chart, not a generic sun-sign horoscope, so you can recognise your strengths, prepare for challenging periods and receive practical Vedic remedies where needed.',
    ],
    list: null,
  },
  {
    slug: 'forecast',
    name: 'Forecast',
    short: 'New opportunities align as patience guides your path ahead now.',
    image: '/images/horodcope.jpg.jpeg',
    pageImage: '/images/photo-1.jpg.jpeg',
    title: 'Horoscope Forecast & Predictions | Astrologer in Mumbai',
    description:
      'Personal horoscope forecast from your birth chart and current transits: career, money, relationship and health predictions by astrologer Alka Chaturvedi.',
    keywords: 'horoscope forecast, yearly horoscope prediction, career prediction astrology, astrologer Mumbai, dasha prediction',
    eyebrow: 'Guidance That Brings Clarity, Balance & Direction',
    h1: 'Horoscope Forecast and Predictions',
    h2: 'Prepare for the Next Chapter',
    intro: [
      'A horoscope forecast shows how the current planetary transits and your running dasha (planetary period) influence the days, months and year ahead. It helps you recognise favourable windows, prepare for slower phases and handle decisions with a calmer mind.',
      'This is a good time to return to unfinished work and ideas you set aside, and to strengthen what you have already started before taking on new commitments.',
      'Financially, practical choices pay off — review expenses, avoid impulsive spending and prioritise savings. Conversations and connections can become more meaningful when you listen as much as you speak.',
      'Creative energy and self-expression are supported too. For guidance specific to you, a personal forecast from Planets At Play reads your own chart rather than a general sun-sign prediction.',
    ],
    highlightsTitle: 'Areas Your Forecast Covers',
    highlights: [
      ['Energy Shift', 'A change in motivation and the right time for fresh intentions.'],
      ['Career Focus', 'Steady effort brings progress — know when to push and when to wait.'],
      ['Emotional Balance', 'Understand your feelings and respond calmly rather than react.'],
      ['Relationship Growth', 'Open, honest communication that strengthens bonds.'],
      ['Financial Awareness', 'Plan wisely and favour long-term stability.'],
      ['Personal Development', 'A phase for self-reflection and releasing limiting beliefs.'],
      ['Creative Flow', 'Explore your talents and begin inspiring projects.'],
      ['Spiritual Alignment', 'Trust your intuition to find clarity and inner peace.'],
    ],
    detailTitle: 'Horoscope Forecast',
    detail: [
      'Approach the coming period with a calm, considered mindset. Patience and sensible planning will serve you better than rushed decisions.',
      'Let go of old worries and trust your instincts — while staying practical about money, health and commitments.',
      'In your career, focus on completing current work well and collaborating with the right people; recognition tends to follow consistent effort.',
      'For accurate, personal predictions, book a Vedic astrology consultation with your birth details. Alka Chaturvedi will read your dasha, transits and yearly chart and suggest simple remedies for challenging phases.',
    ],
    list: null,
  },
  {
    slug: 'matching-of-horoscope',
    name: 'Kundali Matching',
    short: 'Shared values grow stronger as your stars align in harmony now.',
    image: '/images/matching-of-horoscope.jpg',
    pageImage: '/images/photo-2.jpg.jpeg',
    title: 'Kundali Matching for Marriage in Mumbai | Alka Chaturvedi',
    description:
      'Kundali matching (matching of horoscope) for marriage: Guna Milan, Mangal Dosha and full chart reading by astrologer Alka Chaturvedi, Mumbai.',
    keywords: 'kundali matching, kundli matching Mumbai, horoscope matching for marriage, guna milan, mangal dosha, marriage compatibility astrologer',
    eyebrow: 'Compatibility Beyond the Score',
    h1: 'Kundali Matching for Marriage in Mumbai',
    h2: 'Matching of Horoscope for a Harmonious Marriage',
    intro: [
      'Kundali matching, also spelled kundli matching or called horoscope matching, compares the birth charts of two partners to understand emotional compatibility, communication, shared values and the foundation of the relationship.',
      'Differences between partners are normal — the purpose of matching is not a pass-or-fail verdict but practical guidance on where the relationship is naturally strong and where it needs understanding and effort.',
      'Along with the traditional Guna Milan (Ashtakoota) score and Mangal Dosha check, Alka Chaturvedi reviews the Moon signs, Venus and Mars, the seventh house of marriage and the planetary periods running in both charts.',
    ],
    highlightsTitle: 'Key Aspects of Horoscope Matching',
    highlights: [
      ['Emotional Compatibility', 'How naturally you understand and support each other.'],
      ['Personality Balance', 'How your temperaments complement one another.'],
      ['Communication Style', 'How you talk, listen and resolve disagreements.'],
      ['Shared Values', 'Alignment on family, faith, money and life goals.'],
      ['Relationship Strengths', 'The natural strengths your union can build on.'],
      ['Potential Challenges', 'Areas that need awareness, patience and remedies.'],
      ['Family & Lifestyle Harmony', 'Fit with each other’s families and way of living.'],
      ['Long-Term Stability', 'The timing and durability of the marriage.'],
    ],
    detailTitle: 'Why Horoscope Matching Matters',
    detail: [
      'A lasting relationship needs more than attraction. A careful kundli matching consultation can help you understand:',
    ],
    list: [
      'Emotional and mental compatibility',
      'Differences in communication and how to bridge them',
      'Family harmony and expectations',
      'Attitudes towards money and lifestyle',
      'Manglik / Mangal Dosha and its remedies',
      'Long-term strengths of the partnership',
    ],
    sections: [
      {
        title: 'What the 36 Gunas Measure',
        paras: ['Guna Milan, or Ashtakoota, compares the Moon’s nakshatra and sign in both charts across eight factors:'],
        list: [
          'Varna (1 point): outlook and approach to duty',
          'Vashya (2 points): mutual influence',
          'Tara (3 points): well-being, read from the birth stars',
          'Yoni (4 points): physical and instinctive compatibility',
          'Graha Maitri (5 points): friendship between the Moon-sign lords',
          'Gana (6 points): temperament',
          'Bhakoot (7 points): emotional and family harmony',
          'Nadi (8 points): traditionally linked with health and children',
        ],
      },
      {
        title: 'When the Score and the Charts Disagree',
        paras: [
          'A total of 18 or more is the usual benchmark, yet the total can mislead in both directions. A pair with 28 points may have difficult seventh houses, while a pair with 16 may have charts that support each other well. Nadi and Bhakoot dosha also have traditional exceptions, which should be checked before a proposal is refused.',
          'Matching describes compatibility. It is not a medical test, so please discuss health or genetic questions with a doctor. If you are already together and facing difficulties, see <a href="/relationship-guidance/">relationship guidance</a> instead.',
        ],
      },
    ],
  },
  {
    slug: 'muhurat',
    name: 'Muhurat',
    short: 'Auspicious time favors union; blessings surround this day now!',
    image: '/images/shadi-muhurat.jpg',
    pageImage: '/images/photo-4.jpg.jpeg',
    title: 'Shubh Muhurat in Mumbai | Marriage, Griha Pravesh & Business',
    description:
      'Auspicious muhurat for marriage, griha pravesh, business launch, vehicle or property purchase. Personalised Vedic muhurat by Alka Chaturvedi, Mumbai.',
    keywords: 'shubh muhurat, marriage muhurat, griha pravesh muhurat, business opening muhurat, astrologer Mumbai',
    eyebrow: 'Choosing the Right Time for Every Important Beginning',
    h1: 'Shubh Muhurat Consultation in Mumbai',
    h2: 'Auspicious Muhurat for Every New Beginning',
    intro: [
      'A muhurat is a carefully chosen date and time for beginning something important. In Vedic astrology it is selected using the Panchang, planetary positions, nakshatras and — for personal events — the birth charts of the people involved.',
      'Muhurat is commonly sought for marriage, griha pravesh (housewarming), business launches, opening a shop or office, buying a vehicle or property, naming ceremonies, travel and property registration. Each occasion has its own considerations.',
      'A consultation looks at the tithi (lunar day), weekday, nakshatra, yoga, karana and planetary movements. Certain periods are avoided, while others are chosen because they are traditionally supportive.',
      'Muhurat supports good planning — it does not replace preparation and effort — but many people find it brings confidence and peace of mind. Planets At Play offers personalised muhurat guidance based on your event, your running planetary periods and your birth chart.',
    ],
    highlightsTitle: 'Key Elements of Muhurat',
    highlights: [
      ['Auspicious Timing', 'Moments believed to attract positive energies.'],
      ['Planetary Alignment', 'Favourable planetary positions that support harmony and stability.'],
      ['Foundation for Prosperity', 'A start believed to invite success, well-being and happiness.'],
      ['Spiritual Significance', 'Adds sacred meaning to rituals, vows and ceremonies.'],
      ['Avoidance of Inauspicious Periods', 'Rahu Kaal and other unfavourable times are avoided.'],
      ['Purpose-Based Selection', 'Every muhurat is chosen according to the nature of the event.'],
      ['Lunar Influence', 'Moon phases chosen to symbolise growth and emotional balance.'],
      ['Symbol of a Positive Beginning', 'Starting your journey with balance, unity and intention.'],
    ],
    detailTitle: 'Why Is Muhurat Important?',
    detail: [
      'A muhurat marks a significant beginning with care and intention. Each planetary and lunar period is considered to carry a different influence, so choosing a suitable time can help you begin with confidence. A personalised muhurat can help you:',
    ],
    list: [
      'Start with a positive, focused mindset',
      'Make major decisions with greater clarity',
      'Avoid traditionally unsuitable periods',
      'Pick a supportive date for long-term goals',
      'Add structure and intention to a new start',
    ],
  },
];

// The four core services come first; topic pages follow (see extra-services.js).
const services = [...coreServices, ...require('./extra-services')];

const aboutServices = [
  'Vastu Shastra Consultation',
  'Manglik Dosha',
  'Birth Journal',
  'Tarot Reading',
  'Palm Reading',
  'Crystal Ball',
];

const trust = [
  { icon: '/images/100-true.png', title: 'You Speak Directly With Alka Chaturvedi', text: 'Every consultation is one-to-one: in person in Andheri East, by phone or by video call.' },
  { icon: '/images/100-true.png', title: 'Based on Your Full Birth Chart', text: 'Readings use your date, exact time and place of birth, not just your zodiac sign.' },
  { icon: '/images/100-true.png', title: 'Honest Guidance, No False Promises', text: 'Fees are published upfront, and no prediction is presented as guaranteed.' },
];

const plans = [
  {
    name: 'Online Consultation Plan',
    sub: 'Telephone / Google Meet / Zoom',
    price: 2500,
    featured: false,
    features: ['Live astrology consultation', 'Flexible online modes (Call / Video)', 'Answers to specific questions', 'Practical guidance & remedies'],
  },
  {
    name: 'Personal Consultation Plan',
    sub: 'Best for individuals seeking deep, one-on-one guidance.',
    price: 5100,
    featured: true,
    features: ['Personalized astrology consultation', 'Detailed birth chart analysis', 'Career, relationship & life guidance', 'One dedicated private session'],
  },
  {
    name: 'Written Astrology Package',
    sub: 'A written astrology report you can revisit anytime.',
    price: 11000,
    featured: false,
    features: ['Detailed written horoscope analysis', 'Career, marriage, finance & health insights', 'Yearly predictions & remedies', 'Professionally structured report (PDF)'],
  },
];

const zodiac = [
  { slug: 'aries', name: 'Aries', hindi: 'Mesh', dates: 'Mar 21 – Apr 19', symbol: '♈', element: 'Fire', quality: 'Cardinal', ruler: 'Mars', img: 'Aries.png',
    traits: 'bold, energetic and pioneering', strengths: 'courage, initiative, enthusiasm and leadership', challenges: 'impatience, impulsiveness and a quick temper',
    career: 'leadership roles, entrepreneurship, sports, defence, engineering and any field that rewards quick action' },
  { slug: 'taurus', name: 'Taurus', hindi: 'Vrishabh', dates: 'Apr 20 – May 20', symbol: '♉', element: 'Earth', quality: 'Fixed', ruler: 'Venus', img: 'Taurus.png',
    traits: 'steady, loyal and pleasure-loving', strengths: 'patience, reliability, practicality and an eye for beauty', challenges: 'stubbornness, resistance to change and possessiveness',
    career: 'finance, banking, real estate, food, fashion, arts and luxury goods' },
  { slug: 'gemini', name: 'Gemini', hindi: 'Mithun', dates: 'May 21 – Jun 20', symbol: '♊', element: 'Air', quality: 'Mutable', ruler: 'Mercury', img: 'Gemini.png',
    traits: 'curious, witty and adaptable', strengths: 'communication, quick learning, versatility and social ease', challenges: 'restlessness, indecision and scattered focus',
    career: 'media, writing, marketing, sales, teaching, IT and trading' },
  { slug: 'cancer', name: 'Cancer', hindi: 'Kark', dates: 'Jun 21 – Jul 22', symbol: '♋', element: 'Water', quality: 'Cardinal', ruler: 'Moon', img: 'Cancer.png',
    traits: 'caring, intuitive and protective', strengths: 'empathy, loyalty, imagination and a nurturing nature', challenges: 'moodiness, over-sensitivity and holding on to the past',
    career: 'healthcare, hospitality, counselling, education, food and real estate' },
  { slug: 'leo', name: 'Leo', hindi: 'Simha', dates: 'Jul 23 – Aug 22', symbol: '♌', element: 'Fire', quality: 'Fixed', ruler: 'Sun', img: 'Leo.png',
    traits: 'confident, generous and charismatic', strengths: 'leadership, creativity, warmth and loyalty', challenges: 'pride, a need for recognition and stubbornness',
    career: 'management, government, politics, entertainment, design and public-facing roles' },
  { slug: 'virgo', name: 'Virgo', hindi: 'Kanya', dates: 'Aug 23 – Sep 22', symbol: '♍', element: 'Earth', quality: 'Mutable', ruler: 'Mercury', img: 'Virgo.png',
    traits: 'analytical, practical and service-minded', strengths: 'attention to detail, intelligence, discipline and helpfulness', challenges: 'over-thinking, perfectionism and self-criticism',
    career: 'accounting, research, medicine, analytics, editing and administration' },
  { slug: 'libra', name: 'Libra', hindi: 'Tula', dates: 'Sep 23 – Oct 22', symbol: '♎', element: 'Air', quality: 'Cardinal', ruler: 'Venus', img: 'Libra.png',
    traits: 'charming, fair-minded and diplomatic', strengths: 'balance, harmony, partnership skills and aesthetic sense', challenges: 'indecision, people-pleasing and avoiding conflict',
    career: 'law, diplomacy, design, fashion, HR, public relations and consulting' },
  { slug: 'scorpio', name: 'Scorpio', hindi: 'Vrishchik', dates: 'Oct 23 – Nov 21', symbol: '♏', element: 'Water', quality: 'Fixed', ruler: 'Mars', img: 'Scorpio-1024x751-1.png',
    traits: 'intense, determined and perceptive', strengths: 'focus, resilience, loyalty and deep insight', challenges: 'secrecy, jealousy and difficulty letting go',
    career: 'research, investigation, psychology, surgery, insurance and occult sciences' },
  { slug: 'sagittarius', name: 'Sagittarius', hindi: 'Dhanu', dates: 'Nov 22 – Dec 21', symbol: '♐', element: 'Fire', quality: 'Mutable', ruler: 'Jupiter', img: 'Sagittarius.png',
    traits: 'optimistic, adventurous and philosophical', strengths: 'honesty, enthusiasm, wisdom and a love of learning', challenges: 'restlessness, over-promising and bluntness',
    career: 'teaching, law, travel, publishing, spirituality and higher education' },
  { slug: 'capricorn', name: 'Capricorn', hindi: 'Makar', dates: 'Dec 22 – Jan 19', symbol: '♑', element: 'Earth', quality: 'Cardinal', ruler: 'Saturn', img: 'Capricorn.png',
    traits: 'disciplined, ambitious and responsible', strengths: 'perseverance, practicality, patience and long-term planning', challenges: 'rigidity, pessimism and overworking',
    career: 'administration, engineering, finance, construction, government and business management' },
  { slug: 'aquarius', name: 'Aquarius', hindi: 'Kumbh', dates: 'Jan 20 – Feb 18', symbol: '♒', element: 'Air', quality: 'Fixed', ruler: 'Saturn', img: 'Aquarius.png',
    traits: 'independent, inventive and humanitarian', strengths: 'originality, vision, friendliness and progressive thinking', challenges: 'detachment, stubbornness and unpredictability',
    career: 'technology, science, social work, aviation, research and innovation' },
  { slug: 'pisces', name: 'Pisces', hindi: 'Meen', dates: 'Feb 19 – Mar 20', symbol: '♓', element: 'Water', quality: 'Mutable', ruler: 'Jupiter', img: 'Pisces.png',
    traits: 'compassionate, imaginative and spiritual', strengths: 'empathy, creativity, intuition and selflessness', challenges: 'escapism, over-sensitivity and blurred boundaries',
    career: 'arts, music, healing professions, spirituality, film and charity work' },
];

const contactServices = [
  'Personalised birth-chart analysis',
  'Career, business and financial guidance',
  'Marriage and relationship compatibility insights',
  'Health and wellbeing astrological consultations',
  'Gemstone, mantra and Vedic remedy recommendations',
  'Muhurat and auspicious-date guidance',
];

module.exports = { faqs, homeFaqs, homeTopics, homeChecks, services, coreServices, aboutServices, trust, plans, zodiac, contactServices };
