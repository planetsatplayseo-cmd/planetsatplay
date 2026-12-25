/**
 * Page-specific FAQs — exactly 12 per page, shown as 6 (left) + 6 (right) and mirrored in FAQPage schema.
 * Every page gets its own questions, so no two pages publish the same FAQ block (avoids duplicate content).
 *
 * Writing rules (keep them when editing):
 *  - Phrase questions the way people search or ask a voice assistant.
 *  - The first sentence of each answer answers the question directly (featured snippets / AI answers).
 *  - Only state facts that are true for Planets At Play. No invented numbers, guarantees or outcomes.
 */
const site = require('../config/site');
const { plans, zodiac } = require('./content');

const price = (name) => {
  const plan = plans.find((p) => p.name === name);
  return plan ? `₹${plan.price.toLocaleString('en-IN')}` : '';
};
const ONLINE = price('Online Consultation Plan');
const PERSONAL = price('Personal Consultation Plan');
const WRITTEN = price('Written Astrology Package');

/* ------------------------------------------------------------------ About */
const about = [
  { q: 'Who is Alka Chaturvedi?', a: `Alka Chaturvedi is a Vedic astrologer and chartered accountant, and the consultant behind Planets At Play in Chakala, Andheri East, Mumbai. Born and raised in Delhi, she studied Vedic astrology, numerology, birth-chart interpretation and planetary remedies, and offers consultations in person and online.` },
  { q: 'What is Planets At Play?', a: `Planets At Play is Alka Chaturvedi’s astrology practice, based at ${site.address.full}. It offers birth-chart readings, horoscope forecasts, kundli matching and muhurat guidance.` },
  { q: 'What kind of astrology does Alka Chaturvedi practise?', a: 'She practises Vedic astrology (Jyotish), which reads the sidereal positions of the planets, the twelve houses, your Moon sign and nakshatra, and your running planetary periods (dashas).' },
  { q: 'What services does Planets At Play offer besides astrology readings?', a: 'Alongside chart readings, Planets At Play offers Vastu Shastra consultation, Manglik Dosha analysis, birth journals, tarot reading, palm reading and crystal ball sessions.' },
  { q: 'How is a consultation with Alka Chaturvedi different from a newspaper horoscope?', a: 'A consultation reads your own birth chart, prepared from your exact date, time and place of birth. A newspaper horoscope is a general prediction for everyone who shares a Sun sign.' },
  { q: 'Does Alka Chaturvedi suggest remedies?', a: 'Yes, where they are relevant. Remedies can include mantras, gemstones, simple rituals, charity and lifestyle guidance, and they are suggested only after studying your individual chart.' },
  { q: 'What are Alka Chaturvedi’s qualifications and experience?', a: `She has ${site.stats.years} years of astrology practice, trained at ${site.credentials.training.join(' and ')}, and is a member of the ${site.credentials.membership}. She is also a chartered accountant by profession.` },
  { q: 'Can I consult Alka Chaturvedi if I live outside Mumbai or outside India?', a: 'Yes. Consultations are available by telephone, Google Meet or Zoom, so you can consult from any city or country.' },
  { q: 'Which languages does Alka Chaturvedi consult in?', a: 'Consultations are available in English, Hindi and Marathi.' },
  { q: 'Are my birth details and questions kept confidential?', a: 'Yes. Your birth details and the questions you share are used only to prepare and conduct your consultation and are treated as confidential.' },
  { q: 'Does Planets At Play guarantee predictions?', a: 'No. Astrology is offered as guidance for reflection and better-timed decisions. No astrologer can honestly guarantee a specific outcome.' },
  { q: 'How do I book a session with Alka Chaturvedi?', a: `Call ${site.phoneDisplay}, message on WhatsApp, or use the Book Consultation button on this website. The team will confirm a convenient time.` },
];

/* ------------------------------------------------------------------ Services overview */
const servicesPage = [
  { q: 'What astrology services does Planets At Play offer?', a: 'The four core services are birth-chart (kundli) reading, horoscope forecast, kundli matching for marriage and muhurat (auspicious timing). There are also consultations for career, relationships, overseas travel, Vastu, and support during anxiety or depression alongside medical care. Manglik Dosha, tarot and palm reading are available too.' },
  { q: 'Which astrology service should I choose?', a: 'Choose a birth-chart reading to understand yourself and your life patterns, a forecast for the year ahead, kundli matching before marriage, and muhurat to pick a date for an important event.' },
  { q: 'How much does an astrology consultation cost at Planets At Play?', a: `The Online Consultation Plan is ${ONLINE}, the Personal Consultation Plan is ${PERSONAL} and the Written Astrology Package is ${WRITTEN}, each as a one-time fee.` },
  { q: 'What is included in the Online Consultation Plan?', a: `For ${ONLINE} you get a live consultation by telephone, Google Meet or Zoom, answers to your specific questions, and practical guidance and remedies.` },
  { q: 'What is included in the Personal Consultation Plan?', a: `For ${PERSONAL} you get a personalised one-on-one session with a detailed birth-chart analysis and guidance on career, relationships and life.` },
  { q: 'What is included in the Written Astrology Package?', a: `For ${WRITTEN} you receive a detailed written horoscope analysis as a structured PDF report, covering career, marriage, finance and health with yearly predictions and remedies.` },
  { q: 'Can I get these services online?', a: 'Yes. Every service is available by telephone or video call, and the written package is delivered as a PDF.' },
  { q: 'What details do I need to share for any service?', a: 'Your date of birth, exact time of birth and place of birth. Kundli matching needs the same details for both partners; muhurat also needs the type of event and the dates you are considering.' },
  { q: 'What if I don’t know my exact time of birth?', a: 'Share the closest time you know and mention that it is approximate. Birth time affects the ascendant and houses, so an exact time gives a more precise reading.' },
  { q: 'Do you offer Vastu consultation?', a: 'Yes. Vastu Shastra consultation is offered alongside astrology services. Call or message to discuss your home or office.' },
  { q: 'Are consultation fees paid in advance?', a: 'Yes. Fees are payable in advance unless agreed otherwise, and the appointment time is confirmed by the team after booking.' },
  { q: 'Can I reschedule a booked consultation?', a: 'Yes. Please inform the team at least 24 hours in advance to reschedule your appointment.' },
];

/* ------------------------------------------------------------------ Individual services */
const serviceFaqs = {
  ...Object.fromEntries(require('./extra-services').map((s) => [s.slug, s.faqs])),
  'birth-chart-reading': [
    { q: 'What is a birth chart reading?', a: 'A birth chart reading interprets the positions of the planets at the exact moment and place you were born. It describes your personality, strengths, challenges and the timing of important life phases.' },
    { q: 'Is a birth chart the same as a kundli?', a: 'Yes. Birth chart, natal chart, janam kundli and kundali are different names for the same map of the sky at your birth.' },
    { q: 'What details are needed for a birth chart reading?', a: 'Your date of birth, exact time of birth and place of birth (city and country).' },
    { q: 'Why is the exact birth time important?', a: 'The birth time decides your ascendant (lagna) and the placement of the twelve houses, which change roughly every two hours. A few minutes can change house positions and timing.' },
    { q: 'What can a birth chart reveal about my career?', a: 'The 10th house, its ruling planet, and the planets placed there point to natural career strengths and suitable fields. Your running dasha shows when career changes are better supported.' },
    { q: 'Can a birth chart reading help with marriage and relationships?', a: 'Yes. The 7th house, Venus, Mars and the Moon describe your relationship patterns, what you look for in a partner and supportive periods for marriage.' },
    { q: 'What is the difference between a Sun sign, Moon sign and ascendant?', a: 'The Sun sign reflects your core identity, the Moon sign (your Rashi in Vedic astrology) your emotional nature, and the ascendant how you approach life and how others see you.' },
    { q: 'What are dashas in a birth chart reading?', a: 'Dashas are planetary periods in Vedic astrology. They show which planet’s influence is strongest at a given time and help explain the timing of events in your life.' },
    { q: 'Will I receive remedies after my birth chart reading?', a: 'If your chart shows challenging influences, Alka Chaturvedi may suggest remedies such as mantras, gemstones, charity or lifestyle changes suited to your chart.' },
    { q: 'Can I get my birth chart reading online?', a: 'Yes. Birth chart readings are available by telephone, Google Meet or Zoom, as well as in person at the Andheri East office.' },
    { q: 'How often should I get my birth chart read?', a: 'Your birth chart does not change, but planetary periods do. Many people return before major decisions or when a new dasha begins.' },
    { q: 'How do I book a birth chart reading in Mumbai?', a: `Call ${site.phoneDisplay} or use the Book Consultation button. Appointments are available in Andheri East or online.` },
  ],
  forecast: [
    { q: 'What is a horoscope forecast?', a: 'A horoscope forecast is a prediction for a coming period based on your birth chart, your running dasha and current planetary transits. It highlights favourable windows and phases that need patience.' },
    { q: 'How is a personal forecast different from a daily horoscope?', a: 'A daily horoscope is written for everyone with the same Sun sign. A personal forecast reads your own chart, so the timing and themes are specific to you.' },
    { q: 'What period can a forecast cover?', a: 'A forecast typically looks at the months or year ahead. The Written Astrology Package includes yearly predictions in a PDF report.' },
    { q: 'Which areas of life does a forecast cover?', a: 'A forecast can cover career, finances, relationships, health, personal growth and spiritual direction, focusing on the questions you bring.' },
    { q: 'What are planetary transits?', a: 'Transits are the current movements of the planets through the zodiac. Their relationship to the planets in your birth chart shows which areas of life are active at a given time.' },
    { q: 'Can a forecast tell me the right time for a job change?', a: 'A forecast can show periods that are more supportive for career moves, based on your 10th house, dasha and transits. The decision itself remains yours.' },
    { q: 'Does a forecast include Saturn transits like Sade Sati?', a: 'Yes. Important slow-moving transits such as Saturn’s Sade Sati and Jupiter’s yearly transit are considered when they affect your chart.' },
    { q: 'Can a forecast predict exact events?', a: 'No. A forecast shows tendencies and timing, not certainties. It is meant to help you prepare and plan, not to promise specific outcomes.' },
    { q: 'Will I get remedies for difficult periods?', a: 'Yes, where relevant. Simple remedies such as mantras, charity or lifestyle guidance may be suggested to help you handle challenging phases.' },
    { q: 'What details are needed for a horoscope forecast?', a: 'Your date of birth, exact time of birth and place of birth, plus the areas of life you want guidance on.' },
    { q: 'Can I get my forecast as a written report?', a: `Yes. The Written Astrology Package (${WRITTEN}) gives a detailed PDF report including yearly predictions and remedies.` },
    { q: 'How do I book a horoscope forecast consultation?', a: `Call ${site.phoneDisplay} or use the Book Consultation button. Consultations are available online or in Andheri East, Mumbai.` },
  ],
  'matching-of-horoscope': [
    { q: 'What is kundli matching?', a: 'Kundli matching, or horoscope matching, compares the birth charts of two partners to assess emotional, mental and practical compatibility before marriage.' },
    { q: 'What is Guna Milan?', a: 'Guna Milan (Ashtakoota) is the traditional Vedic score that compares eight factors from both partners’ Moon signs and nakshatras, for a total of 36 points.' },
    { q: 'How many gunas should match for marriage?', a: 'Traditionally, 18 or more out of 36 is considered acceptable. However, the score alone is not enough — the full charts of both partners should be compared.' },
    { q: 'What is Mangal Dosha (Manglik Dosha)?', a: 'Mangal Dosha is a traditional condition where Mars is placed in certain houses of the birth chart. It is checked in both charts during matching, along with factors that can cancel or reduce it.' },
    { q: 'Can a marriage happen if one partner is Manglik?', a: 'Often, yes. Mangal Dosha may be cancelled by placements in either chart, or both partners may have it. A full chart comparison and suitable remedies give clearer guidance than the label alone.' },
    { q: 'Which birth details do both partners need for horoscope matching?', a: 'Both partners need their date of birth, exact time of birth and place of birth (city and country).' },
    { q: 'What does a full kundli matching consultation check beyond the guna score?', a: 'It reviews both Moon signs, Venus and Mars, the 7th house of marriage, Mangal Dosha and the planetary periods running in both charts.' },
    { q: 'Is kundli matching useful for love marriages?', a: 'Yes. Couples in love marriages use kundli matching to understand their strengths, likely friction points and supportive timing for the wedding.' },
    { q: 'What happens if our kundlis don’t match well?', a: 'A low score is not a verdict. The consultation explains where compatibility is strong, which areas need effort, and any remedies that may help.' },
    { q: 'Can kundli matching suggest a wedding date?', a: 'Yes. After matching, a marriage muhurat can be selected using both partners’ charts and the Panchang.' },
    { q: 'Can kundli matching be done online?', a: 'Yes. Share both partners’ birth details and the consultation can take place by telephone, Google Meet or Zoom.' },
    { q: 'How do I book kundli matching in Mumbai?', a: `Call ${site.phoneDisplay} or use the Book Consultation button. Consultations are available in Andheri East or online.` },
  ],
  muhurat: [
    { q: 'What is a muhurat?', a: 'A muhurat is an auspicious date and time chosen using Vedic astrology to begin an important event, such as a wedding, housewarming or business launch.' },
    { q: 'For which events can I get a muhurat?', a: 'Common events include marriage, griha pravesh (housewarming), business or shop opening, buying a vehicle or property, naming ceremonies, travel and property registration.' },
    { q: 'How is a muhurat calculated?', a: 'A muhurat considers the Panchang — tithi (lunar day), weekday, nakshatra, yoga and karana — along with planetary positions and, for personal events, the birth charts of the people involved.' },
    { q: 'What is a griha pravesh muhurat?', a: 'A griha pravesh muhurat is an auspicious date and time to enter a new home for the first time, chosen using the Panchang and the family’s charts.' },
    { q: 'What is a marriage muhurat?', a: 'A marriage (shubh vivah) muhurat is a wedding date and time selected using the Panchang and both partners’ birth charts, usually after kundli matching.' },
    { q: 'What is Rahu Kaal and why is it avoided?', a: 'Rahu Kaal is a daily period of about one and a half hours that is traditionally considered unsuitable for starting new work. Muhurat selection avoids it.' },
    { q: 'Do I need my birth chart for a muhurat?', a: 'For personal events such as marriage, griha pravesh or a business launch, birth details help choose a time that suits you. General muhurats can be chosen from the Panchang alone.' },
    { q: 'How far in advance should I ask for a muhurat?', a: 'Ask as early as you can, especially for weddings and housewarmings, so the muhurat options fit your venue, travel and family plans.' },
    { q: 'Can you give me more than one muhurat option?', a: 'Yes. Where possible, suitable alternatives are shared so you can choose a date that works practically.' },
    { q: 'What information do you need for a muhurat?', a: 'The type of event, the city where it will happen, the date range you are considering, and birth details of the people involved for personal events.' },
    { q: 'Does a muhurat guarantee success?', a: 'No. A muhurat supports a positive, well-planned beginning; it does not replace preparation and effort.' },
    { q: 'How do I book a muhurat consultation?', a: `Call ${site.phoneDisplay} or use the Book Consultation button. Muhurat guidance is available online or at the Andheri East office.` },
  ],
};

/* ------------------------------------------------------------------ City directory */
const locationIndex = [
  { q: 'Can I consult Alka Chaturvedi online from any city in India?', a: 'Yes. Consultations are available by telephone, Google Meet or Zoom from any city in India or abroad.' },
  { q: 'Does Planets At Play have offices in other cities?', a: `No. The only office is at ${site.address.full}. Consultations for other cities are online.` },
  { q: 'Is an online astrology consultation as detailed as an in-person one?', a: 'Yes. The reading is based on your birth chart, which is the same whether you consult online or in person.' },
  { q: 'Which cities are listed on this page?', a: 'This page lists 55 Indian cities, from Mumbai, Delhi and Bengaluru to Chandigarh, Guwahati and Hubli-Dharwad. Each city page explains how to book an online consultation.' },
  { q: 'What do I need for an online consultation?', a: 'Your date, exact time and place of birth, a phone or a device for Google Meet or Zoom, and the questions you want to discuss.' },
  { q: 'How much does an online astrology consultation cost?', a: `The Online Consultation Plan is ${ONLINE} as a one-time fee.` },
  { q: 'Can I book kundli matching online from another city?', a: 'Yes. Share both partners’ birth details and the matching consultation can be held by phone or video.' },
  { q: 'Can I get a muhurat for an event in another city?', a: 'Yes. Tell us the city where the event will take place, because the Panchang timings depend on the location.' },
  { q: 'Can I receive a written astrology report instead of a call?', a: `Yes. The Written Astrology Package (${WRITTEN}) is delivered as a PDF report, wherever you live.` },
  { q: 'What time zone are consultations scheduled in?', a: 'Appointments are confirmed in Indian Standard Time (IST). If you are abroad, mention your time zone when booking.' },
  { q: 'Which languages are available for online consultations?', a: 'English, Hindi and Marathi.' },
  { q: 'How do I book an online consultation from my city?', a: `Call ${site.phoneDisplay}, message on WhatsApp, or use the Book Consultation button on any page.` },
];

/* ------------------------------------------------------------------ Zodiac index */
const zodiacIndex = [
  { q: 'What are the 12 zodiac signs?', a: 'Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius and Pisces.' },
  { q: 'What are the Vedic (Hindi) names of the zodiac signs?', a: 'Mesh (Aries), Vrishabh (Taurus), Mithun (Gemini), Kark (Cancer), Simha (Leo), Kanya (Virgo), Tula (Libra), Vrishchik (Scorpio), Dhanu (Sagittarius), Makar (Capricorn), Kumbh (Aquarius) and Meen (Pisces).' },
  { q: 'What is a Rashi in Vedic astrology?', a: 'Rashi usually means your Moon sign — the sign the Moon occupied at your birth. In Vedic astrology it is considered more important than the Sun sign for daily predictions.' },
  { q: 'Why is my Vedic sign different from my Western sign?', a: 'Western astrology uses the tropical zodiac, while Vedic astrology uses the sidereal zodiac, which is currently offset by about 23–24 degrees. Many people’s Vedic sign is the previous sign.' },
  { q: 'How do I find my Moon sign?', a: 'Your Moon sign is calculated from your exact date, time and place of birth. A birth chart reading tells you your Moon sign, ascendant and nakshatra.' },
  { q: 'What are the four elements of the zodiac?', a: 'Fire (Aries, Leo, Sagittarius), Earth (Taurus, Virgo, Capricorn), Air (Gemini, Libra, Aquarius) and Water (Cancer, Scorpio, Pisces).' },
  { q: 'What are cardinal, fixed and mutable signs?', a: 'Cardinal signs (Aries, Cancer, Libra, Capricorn) initiate, fixed signs (Taurus, Leo, Scorpio, Aquarius) sustain, and mutable signs (Gemini, Virgo, Sagittarius, Pisces) adapt.' },
  { q: 'Which planets rule the zodiac signs in Vedic astrology?', a: 'Mars rules Aries and Scorpio, Venus rules Taurus and Libra, Mercury rules Gemini and Virgo, the Moon rules Cancer, the Sun rules Leo, Jupiter rules Sagittarius and Pisces, and Saturn rules Capricorn and Aquarius.' },
  { q: 'Which zodiac signs are compatible?', a: 'Traditionally, fire signs suit air signs and earth signs suit water signs. For marriage, kundli matching compares the full charts, which is far more reliable than Sun signs.' },
  { q: 'Is my zodiac sign enough to predict my future?', a: 'No. Your sign is one factor. Accurate guidance comes from your full birth chart — ascendant, Moon sign, nakshatra, planetary placements and running dasha.' },
  { q: 'What is the ascendant (lagna)?', a: 'The ascendant is the sign rising on the eastern horizon at your birth. It sets the twelve houses of your chart and describes how you approach life.' },
  { q: 'How can I get a personal reading for my zodiac sign?', a: `Book a birth chart reading with Alka Chaturvedi by calling ${site.phoneDisplay}. It covers your Sun sign, Moon sign, ascendant and much more.` },
];

/* ------------------------------------------------------------------ Zodiac sign pages (12 unique FAQs each) */
const GEMS = { Mars: 'red coral (Moonga)', Venus: 'diamond or white sapphire', Mercury: 'emerald (Panna)', Moon: 'pearl (Moti)', Sun: 'ruby (Manik)', Jupiter: 'yellow sapphire (Pukhraj)', Saturn: 'blue sapphire (Neelam)' };
const DAYS = { Mars: 'Tuesday', Venus: 'Friday', Mercury: 'Wednesday', Moon: 'Monday', Sun: 'Sunday', Jupiter: 'Thursday', Saturn: 'Saturday' };
const FRIENDLY_ELEMENT = { Fire: 'Air', Air: 'Fire', Earth: 'Water', Water: 'Earth' };

function zodiacSignFaqs(z) {
  const i = zodiac.indexOf(z);
  const opposite = zodiac[(i + 6) % 12];
  const sameElement = zodiac.filter((s) => s.element === z.element && s.slug !== z.slug).map((s) => s.name);
  const friendly = zodiac.filter((s) => s.element === FRIENDLY_ELEMENT[z.element]).map((s) => s.name);
  return [
    { q: `What are the dates of the ${z.name} zodiac sign?`, a: `${z.name} covers people born between ${z.dates} in the Western (tropical) zodiac. In Vedic astrology your sign is calculated from the sidereal zodiac, so it can differ.` },
    { q: `What is ${z.name} called in Hindi or Vedic astrology?`, a: `${z.name} is called ${z.hindi} Rashi in Vedic astrology. Its symbol is ${z.symbol}.` },
    { q: `Which planet rules ${z.name}?`, a: `${z.ruler} rules ${z.name}. The ruling planet’s strength and placement in your birth chart shapes how ${z.name} qualities show up for you.` },
    { q: `What element and quality is ${z.name}?`, a: `${z.name} is a ${z.element.toLowerCase()} sign with a ${z.quality.toLowerCase()} quality. The other ${z.element.toLowerCase()} signs are ${sameElement.join(' and ')}.` },
    { q: `What is the personality of a ${z.name}?`, a: `${z.name} natives are typically ${z.traits}. Your Moon sign, ascendant and planetary placements add important detail to this general picture.` },
    { q: `What are the strengths of ${z.name}?`, a: `Common ${z.name} strengths are ${z.strengths}.` },
    { q: `What are the weaknesses of ${z.name}?`, a: `${z.name} natives may need to watch out for ${z.challenges}. Awareness and well-timed remedies help turn these into growth.` },
    { q: `Which careers suit ${z.name}?`, a: `Fields that often suit ${z.name} include ${z.career}. The 10th house and your running dasha give more precise career guidance.` },
    { q: `Which signs are most compatible with ${z.name}?`, a: `Traditionally, ${z.name} gets along well with fellow ${z.element.toLowerCase()} signs (${sameElement.join(', ')}) and with ${FRIENDLY_ELEMENT[z.element].toLowerCase()} signs (${friendly.join(', ')}). For marriage, full kundli matching is more reliable than Sun signs.` },
    { q: `What is the opposite sign of ${z.name}?`, a: `The opposite sign of ${z.name} is ${opposite.name} (${opposite.hindi}). Opposite signs often attract and balance each other, but they also need understanding.` },
    { q: `Which gemstone and day are associated with ${z.name}?`, a: `${z.name} is ruled by ${z.ruler}, which is traditionally associated with ${GEMS[z.ruler]} and with ${DAYS[z.ruler]}. Wear a gemstone only after your own chart has been checked.` },
    { q: `How can a ${z.name} get a personal astrology reading?`, a: `Book a birth chart reading with Alka Chaturvedi by calling ${site.phoneDisplay}. Your personal chart reveals far more than your ${z.name} Sun sign.` },
  ];
}
const zodiacSigns = Object.fromEntries(zodiac.map((z) => [z.slug, zodiacSignFaqs(z)]));

/* ------------------------------------------------------------------ Reviews */
const reviews = [
  { q: 'Where can I read reviews of Planets At Play?', a: 'Verified client reviews are published on this page as they are collected. You can also read reviews on the Planets At Play Google Business Profile and Facebook page.' },
  { q: 'Are the reviews on this website real?', a: 'Only genuine feedback from clients is published here. Planets At Play does not write or buy reviews.' },
  { q: 'How do I leave a review for Alka Chaturvedi?', a: 'Use the review buttons on this page to post on Google or Facebook after your consultation.' },
  { q: 'Can I leave a review if I consulted online?', a: 'Yes. Online clients are welcome to share their experience in exactly the same way as in-person clients.' },
  { q: 'Will my birth details appear in my review?', a: 'No. Reviews show only what you choose to write. Your birth details and consultation notes stay confidential.' },
  { q: 'Can I review a specific service?', a: 'Yes. Mention the service you booked — such as birth-chart reading, kundli matching, forecast or muhurat — so others know what your feedback refers to.' },
  { q: 'What should I write in my review?', a: 'Describe your experience honestly: how the consultation was conducted, how clearly things were explained and whether the guidance was useful to you.' },
  { q: 'How is client feedback used?', a: 'Feedback helps other people decide whether a consultation is right for them, and helps Planets At Play improve how consultations are explained and delivered.' },
  { q: 'Can I contact Planets At Play about a concern instead of posting a review?', a: `Yes. Call ${site.phoneDisplay} or email ${site.email} and the team will respond.` },
  { q: 'Why don’t reviews include star ratings for predictions?', a: 'Astrology offers guidance rather than guaranteed outcomes, so reviews are best read as experiences of the consultation itself.' },
  { q: 'How do I choose a genuine astrologer in Mumbai?', a: 'Look for a clear address and phone number, transparent fees, explanations based on your own birth chart, and an astrologer who does not promise guaranteed outcomes.' },
  { q: 'How can I book a consultation after reading the reviews?', a: `Call ${site.phoneDisplay} or use the Book Consultation button to arrange an online or in-person session.` },
];

/* ------------------------------------------------------------------ Privacy */
const privacy = [
  { q: 'What personal information does Planets At Play collect?', a: 'When you contact or book with us, we may collect your name, phone number, email address, birth details and the questions you share, plus anonymous website usage data.' },
  { q: 'Why does Planets At Play need my birth details?', a: 'Your date, time and place of birth are needed to prepare your birth chart and conduct your consultation or report.' },
  { q: 'Are my birth details kept confidential?', a: 'Yes. Birth details are treated as confidential and are used only for your consultation.' },
  { q: 'Does Planets At Play sell or share my data?', a: 'No. Your personal information is never sold or rented. It is shared only with service providers needed to run the website and bookings, or where required by law.' },
  { q: 'Does this website use cookies?', a: 'The website may use essential cookies and analytics tools such as Google Analytics, which collect anonymous information. You can disable cookies in your browser settings.' },
  { q: 'What happens to the information I submit in the contact form?', a: 'It is used only to respond to your enquiry and arrange your consultation.' },
  { q: 'How can I see the personal information you hold about me?', a: `Email ${site.email} to ask for access to the information we hold about you.` },
  { q: 'Can I ask Planets At Play to delete my information?', a: `Yes. Write to ${site.email} to ask for your personal information to be corrected or deleted.` },
  { q: 'Is the Planets At Play website secure?', a: 'Yes. The website is served over HTTPS, so information you submit through it is encrypted in transit.' },
  { q: 'Is my payment information stored on this website?', a: 'The website does not ask for card details. Payment arrangements are confirmed by the team when your booking is confirmed.' },
  { q: 'Does this privacy policy apply to WhatsApp and phone enquiries?', a: 'Yes. Information you share by phone, WhatsApp or email is handled in the same way as information submitted on the website.' },
  { q: 'Who do I contact about privacy questions?', a: `Contact ${site.legalName} at ${site.email} or ${site.phoneDisplay}.` },
];

/* ------------------------------------------------------------------ Terms */
const terms = [
  { q: 'What are the terms for booking a consultation with Planets At Play?', a: 'By booking a consultation or using this website you agree to these terms, including advance payment, rescheduling notice and the nature of astrological guidance.' },
  { q: 'Does Planets At Play guarantee the results of a consultation?', a: 'No. Consultations, predictions and remedies are offered for guidance and self-reflection, and outcomes cannot be guaranteed.' },
  { q: 'Is astrology a substitute for medical, legal or financial advice?', a: 'No. Astrology is not a substitute for professional medical, legal, financial or psychological advice.' },
  { q: 'Do I need to pay in advance?', a: 'Yes. Consultation fees are payable in advance unless agreed otherwise.' },
  { q: 'Where are the consultation fees listed?', a: `Fees are listed on the website: ${ONLINE} for the Online Consultation Plan, ${PERSONAL} for the Personal Consultation Plan and ${WRITTEN} for the Written Astrology Package.` },
  { q: 'How is my appointment time confirmed?', a: 'The team confirms your appointment time after you book.' },
  { q: 'Can I reschedule my consultation?', a: 'Yes. Please inform the team at least 24 hours in advance to reschedule.' },
  { q: 'Can I get a refund?', a: 'Fees for completed consultations or delivered written reports are non-refundable.' },
  { q: 'What if my birth details are wrong?', a: 'The accuracy of a reading depends on the birth details you provide, so please double-check your date, time and place of birth before booking.' },
  { q: 'Can I share or publish my written astrology report?', a: 'The report is prepared for your personal use. Ask the team before republishing it publicly.' },
  { q: 'Do these terms apply to online consultations?', a: 'Yes. The same terms apply to consultations by telephone, Google Meet, Zoom and in person.' },
  { q: 'Who do I contact about these terms?', a: `Email ${site.email} or call ${site.phoneDisplay}.` },
];

/* ------------------------------------------------------------------ HTML sitemap */
const htmlSitemap = [
  { q: 'What pages are on the Planets At Play website?', a: 'The site has a homepage, About, Services, nine service pages, twelve zodiac sign guides, pages for 16 Mumbai areas, online consultation pages for 54 cities, Reviews, Contact and policy pages — all listed on this sitemap.' },
  { q: 'Where can I find the astrology services?', a: 'Open Services, or go directly to Birth Chart Reading, Forecast, Kundali Matching, Muhurat, Career Prediction or Vastu Consultation from the Services column of this sitemap.' },
  { q: 'Where can I read about my zodiac sign?', a: 'Use the Zodiac Signs column to open the guide for your sign, or the All Zodiac Signs page for an overview.' },
  { q: 'Is there a page for my city?', a: 'Yes, for 55 Indian cities. Use the Astrologer by City column; Mumbai links to the homepage because the office is in Andheri East.' },
  { q: 'Where can I find the office address and map?', a: `On the Contact Us page. The office is at ${site.address.full}.` },
  { q: 'Where can I see the consultation prices?', a: 'Consultation plans and prices are shown on the homepage and the Services page.' },
  { q: 'Where can I read client reviews?', a: 'Open the Reviews page from the Main Pages column.' },
  { q: 'Is there an XML sitemap for search engines?', a: 'Yes. The XML sitemap is at /sitemap.xml and lists every public page for Google and Bing.' },
  { q: 'How can AI assistants learn about Planets At Play?', a: 'A plain-text summary of the business, services and key answers is published at /llms.txt.' },
  { q: 'Where are the privacy policy and terms?', a: 'Both are linked in the Main Pages column and in the website footer.' },
  { q: 'What should I do if a link doesn’t work?', a: `Please let us know at ${site.email} so it can be fixed.` },
  { q: 'How do I book a consultation from any page?', a: `Use the Book Consultation or call buttons on every page, or call ${site.phoneDisplay}.` },
];

module.exports = { about, servicesPage, serviceFaqs, locationIndex, zodiacIndex, zodiacSigns, reviews, privacy, terms, htmlSitemap };
