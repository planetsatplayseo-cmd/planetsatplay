/**
 * Unique, hand-written content for each online location page (part 1 of 4).
 * Every city has its own heading, paragraphs, consultation themes and birth-details tip.
 * Keep claims factual: there is no office outside Andheri East, Mumbai, and no client numbers are claimed.
 * Service keys: b = birth-chart-reading, f = forecast, m = matching-of-horoscope, u = muhurat
 */
module.exports = {
  delhi: {
    state: 'Delhi (NCT)',
    region: 'north',
    heading: 'Vedic Astrology Guidance for Delhi, Without the Commute',
    intro:
      'Delhi runs on long days: office hours in Connaught Place or Gurugram, metro rides across the city and family commitments that rarely leave a free afternoon. An online consultation with Alka Chaturvedi fits into that schedule. You join by phone or video from home or work, and the session is built around your own birth chart rather than a general sun-sign reading.',
    local:
      'Many Delhi families still plan around the Hindu calendar — Karva Chauth moonrise, the Navratri fasts, Diwali puja timing and the winter wedding season between November and February. If you are fixing a wedding date, a griha pravesh or the start of a new venture, a muhurat consultation looks at the panchang together with the charts of the people involved.',
    focus: [
      { title: 'Government exams and job changes', text: 'Questions about preparing for competitive exams, a transfer or a move from a government job to the private sector can be discussed through the dasha periods running in your chart.', service: 'f' },
      { title: 'Winter wedding season dates', text: 'Wedding dates in North India fill up fast. Kundli matching and a shortlist of suitable muhurat dates can be prepared before families book venues.', service: 'u' },
      { title: 'Joint-family decisions', text: 'When several generations live together, a reading can look at how a property purchase or a relocation sits in the charts of the people it affects most.', service: 'b' },
    ],
    tip: 'If you were born in a hospital in Noida, Gurugram or Faridabad, give that city as your place of birth rather than “Delhi”. A few kilometres rarely changes much, but the exact place is what the chart is calculated from.',
  },

  bengaluru: {
    state: 'Karnataka',
    region: 'south',
    heading: 'An Online Astrologer for Bengaluru’s Working Professionals',
    intro:
      'Bengaluru’s tech parks, start-ups and research institutes mean many residents work long or shifted hours, sometimes overlapping with US or European teams. Consulting Alka Chaturvedi online removes the need to find a local slot: you pick a time by phone or video that suits your schedule, and the discussion is based on your complete birth chart.',
    local:
      'Ugadi marks the new year for many Kannada-speaking families, and it is a traditional time to read the year’s panchang. Whether you grew up in Karnataka or moved to Bengaluru for work, a yearly forecast can be a practical way to think through the months ahead. Consultations are in English, Hindi or Marathi.',
    focus: [
      { title: 'Career switches and start-ups', text: 'Thinking about leaving a stable job for a start-up, or about an onsite opportunity abroad? A forecast looks at the timing of the planetary periods active in your chart.', service: 'f' },
      { title: 'Relationships across cities', text: 'Many couples in Bengaluru come from different states and traditions. Kundli matching can be done for both partners even if your families follow different calendars.', service: 'm' },
      { title: 'Buying a first home', text: 'A muhurat for registration, griha pravesh or the first puja in a new apartment can be chosen around your work calendar.', service: 'u' },
    ],
    tip: 'If your birth time is recorded in a hospital discharge summary, use that over a family estimate. In Bengaluru many births since the 1990s were in large hospitals with accurate records, so it is worth asking your parents for the document.',
  },

  hyderabad: {
    state: 'Telangana',
    region: 'south',
    heading: 'Astrology Consultations Online for Hyderabad and Secunderabad',
    intro:
      'From the old city around Charminar to HITEC City and Gachibowli, Hyderabad combines old family traditions with a fast-growing IT and pharma economy. If you live anywhere in the twin cities, you can speak with Alka Chaturvedi by phone or video and discuss your birth chart without travelling to Mumbai.',
    local:
      'Telugu-speaking families mark Ugadi as the new year and many follow the panchang closely for weddings, upanayanam and house-warming ceremonies. A muhurat consultation can help you shortlist dates and times that suit both the panchang and the charts of the people involved. Sessions are held in English or Hindi.',
    focus: [
      { title: 'IT and pharma careers', text: 'Questions about promotions, changing companies or moving abroad for work can be explored through the current dasha and major transits.', service: 'f' },
      { title: 'Matching for arranged marriages', text: 'If families have exchanged horoscopes, a detailed kundli matching looks beyond the guna score at the full charts of both partners.', service: 'm' },
      { title: 'Understanding your own chart', text: 'A birth-chart reading explains the placements in your kundli in plain language, so you know what the chart actually says about you.', service: 'b' },
    ],
    tip: 'Some older Telugu horoscopes record the birth time in ghatis or by the nakshatra running at birth. Share the original document if you have it — the time can usually be converted to standard clock time.',
  },

  ahmedabad: {
    state: 'Gujarat',
    region: 'west',
    heading: 'Vedic Astrology for Ahmedabad’s Families and Businesses',
    intro:
      'Ahmedabad has a long trading culture, and many families here run their own businesses across textiles, chemicals, diamonds and retail. That often brings questions about when to expand, take on a partner or start something new. Alka Chaturvedi offers consultations by phone or video, so you can discuss these questions from home or your office.',
    local:
      'In Gujarat, the day after Diwali begins the new year for many families, and Chopda Pujan — the worship of new account books — is done at a chosen muhurat. Uttarayan in January and Navratri garba are big community events too. If you want a date for a shop opening, a new office or signing a partnership, a muhurat consultation can help.',
    focus: [
      { title: 'Business muhurat', text: 'Shop openings, new account books, factory inaugurations and partnership signings can be timed with a muhurat chosen for the owner’s chart.', service: 'u' },
      { title: 'Marriage matching within the community', text: 'Kundli matching compares both partners’ charts in detail, which helps families who want more than a guna score.', service: 'm' },
      { title: 'Next generation in the business', text: 'If a son or daughter is deciding whether to join the family business or follow another path, a birth-chart reading can open up that conversation.', service: 'b' },
    ],
    tip: 'Gujarati family records sometimes give the date by Vikram Samvat (the Hindu calendar year, about 57 years ahead of the Gregorian year). If that is all you have, share it as written along with the tithi and month — it can be converted.',
  },

  chennai: {
    state: 'Tamil Nadu',
    region: 'south',
    heading: 'Online Vedic Astrologer for Chennai',
    intro:
      'Chennai has a deep astrological tradition, and many families here keep a jathagam (horoscope) written at birth. If you want a second view on your chart, or would like to talk through a specific question with someone outside your circle, you can consult Alka Chaturvedi by phone or video from anywhere in Chennai.',
    local:
      'Puthandu, the Tamil New Year in mid-April, is when many households read the new panchangam. Wedding dates are often chosen around auspicious months and avoided during inauspicious periods such as Aadi. Consultations are held in English or Hindi, so Tamil-speaking clients usually consult in English.',
    focus: [
      { title: 'A second opinion on your jathagam', text: 'Bring your existing horoscope and your birth details. A birth-chart reading can explain the placements and what they suggest about your questions.', service: 'b' },
      { title: 'Matching beyond porutham', text: 'Tamil matching often looks at the ten poruthams. A full kundli comparison also looks at each partner’s chart as a whole.', service: 'm' },
      { title: 'Automotive and IT career questions', text: 'Many Chennai residents work in manufacturing, auto or IT. A forecast can look at job changes, transfers or a move overseas.', service: 'f' },
    ],
    tip: 'A Tamil jathagam is usually drawn as a square South Indian chart. That is the same sidereal zodiac used in the consultation, so you do not need to redraw it — just share the birth date, time and place it was based on.',
  },

  kolkata: {
    state: 'West Bengal',
    region: 'east',
    heading: 'Astrology Consultations by Phone or Video for Kolkata',
    intro:
      'Kolkata families have long kept a kosthi (horoscope) for each child, and many still consult it at important moments — admissions, marriage and buying property. If you live in Kolkata or its suburbs, you can speak with Alka Chaturvedi online about your chart and the questions you have right now.',
    local:
      'Poila Boishakh begins the Bengali year in April, and Durga Puja in autumn is the city’s biggest celebration. Bengali weddings follow their own panjika dates, so families often have a limited set of auspicious days in a season. A muhurat consultation can help when choosing among those dates.',
    focus: [
      { title: 'Wedding dates from the panjika', text: 'If your family has shortlisted panjika dates, a consultation can compare them with the charts of the bride and groom.', service: 'u' },
      { title: 'Studying or working away from home', text: 'Many young people from Kolkata move to other cities or countries. A forecast can look at timing for higher studies, jobs or relocation.', service: 'f' },
      { title: 'Reading an old family kosthi', text: 'If you have a handwritten horoscope from birth, a birth-chart reading can explain it alongside a fresh calculation.', service: 'b' },
    ],
    tip: 'Older Bengali records sometimes give the date in the Bangla calendar (for example, a day of Baishakh or Kartik). Share it with the Bengali year if that is what you have.',
  },

  surat: {
    state: 'Gujarat',
    region: 'west',
    heading: 'Online Astrologer for Surat’s Diamond and Textile Families',
    intro:
      'Surat is known worldwide for diamond cutting and polishing, and its textile markets supply fabric across India. With so many family-run units, decisions about expansion, partnerships and handing over responsibility often come up. Alka Chaturvedi offers phone and video consultations, so you can talk through these questions without leaving the city.',
    local:
      'Like the rest of Gujarat, Surat celebrates the new year after Diwali, when many traders perform Chopda Pujan for new account books. The city’s Ghari is eaten on Chandi Padvo, and Navratri brings garba to every neighbourhood. If you need a date for a new unit, showroom or office, a muhurat consultation can help with the choice.',
    focus: [
      { title: 'Timing a new unit or showroom', text: 'A muhurat can be chosen for starting a new diamond unit, a textile shop or moving into new premises.', service: 'u' },
      { title: 'Partnership questions', text: 'Before taking on a business partner, a reading can look at the timing indicated in your own chart for such a change.', service: 'f' },
      { title: 'Marriage within close-knit families', text: 'Kundli matching for both partners helps families make an informed decision before the engagement.', service: 'm' },
    ],
    tip: 'If you were born in a small town near Surat — Navsari, Bardoli or Bharuch, for example — give that town as your birth place. The chart is calculated from the actual coordinates.',
  },

  pune: {
    state: 'Maharashtra',
    region: 'west',
    heading: 'Vedic Astrology Consultations in Marathi, Hindi or English for Pune',
    intro:
      'Pune is close to Mumbai but different in pace: students at its colleges, engineers in Hinjewadi and Kharadi, and families who have lived in the peths for generations. Consultations with Alka Chaturvedi are available by phone or video, and Marathi is one of the three languages offered, so you can talk in whichever language you are most comfortable with.',
    local:
      'Ganeshotsav in Pune has a public tradition dating back to the 1890s, and Gudi Padwa marks the Marathi new year. Many Pune families still look for a muhurat for griha pravesh, vehicle purchase or the start of a new business. If you can travel to Mumbai, in-person appointments are possible at the Andheri East office; otherwise everything can be done online.',
    focus: [
      { title: 'Students and early careers', text: 'For students choosing a stream or graduates weighing their first job offers, a forecast can look at the timing of these decisions.', service: 'f' },
      { title: 'Griha pravesh and vehicle muhurat', text: 'Moving into a new flat in Wakad or Baner, or buying a car? A muhurat can be chosen around your available dates.', service: 'u' },
      { title: 'Marathi matching traditions', text: 'Kundli matching for Marathi families considers both charts in detail, alongside the traditional gun milan.', service: 'm' },
    ],
    tip: 'If you were born in Pimpri-Chinchwad, Khadki or another part of the Pune district, mention the exact area. It is a small detail, but it is easy to get right at the start.',
  },

  jaipur: {
    state: 'Rajasthan',
    region: 'north',
    heading: 'Online Astrology Guidance for Jaipur, the City of Jantar Mantar',
    intro:
      'Jaipur’s Jantar Mantar, built by Maharaja Sawai Jai Singh II in the early 18th century, is one of the best-known reminders of India’s long interest in watching the sky. Today, people in the Pink City can consult Alka Chaturvedi online by phone or video and discuss their own birth chart without travelling.',
    local:
      'Teej and Gangaur are major festivals for women in Jaipur, and wedding dates in Rajasthan are often fixed many months ahead. Jaipur is also a centre of the gemstone trade. If someone has suggested a gemstone for you, a consultation can look at whether it is appropriate for your chart before you buy one.',
    focus: [
      { title: 'Before buying a gemstone', text: 'Gemstones are often recommended casually. A birth-chart reading can look at the planets involved before you invest in one.', service: 'b' },
      { title: 'Rajasthani wedding planning', text: 'Kundli matching and a muhurat for the wedding can be done together so families can plan with more confidence.', service: 'm' },
      { title: 'Tourism and handicraft businesses', text: 'If your income depends on seasonal trade, a forecast can look at the year ahead for your business decisions.', service: 'f' },
    ],
    tip: 'Rajasthani families sometimes record a child’s birth in a family priest’s register rather than a hospital record. If so, share what the register says — date, time and the place of birth — exactly as written.',
  },

  lucknow: {
    state: 'Uttar Pradesh',
    region: 'north',
    heading: 'Astrologer for Lucknow – Online Consultations in Hindi or English',
    intro:
      'Lucknow is known for its tehzeeb — its courtesy — and for families who value tradition when it comes to marriage and major decisions. If you live in Gomti Nagar, Hazratganj, Aliganj or anywhere else in the city, you can consult Alka Chaturvedi by phone or video in Hindi or English.',
    local:
      'In Uttar Pradesh, weddings, mundan and griha pravesh are commonly fixed by muhurat, and kundli matching is a routine step before an arranged marriage. A consultation does not replace your family pandit; it can be a second view, or a way to understand the reasoning behind a date or match.',
    focus: [
      { title: 'Kundli matching for arranged marriages', text: 'Beyond the guna score, a full comparison looks at the seventh house, manglik status and timing in both charts.', service: 'm' },
      { title: 'Government service and transfers', text: 'Many Lucknow families have members in state or central service. A forecast can look at periods of change in your chart.', service: 'f' },
      { title: 'Mundan and naming ceremonies', text: 'Family ceremonies for children can be planned with a muhurat that suits the panchang.', service: 'u' },
    ],
    tip: 'If your birth time is uncertain — for example, “around sunrise” — say so. An approximate time can still be used, and the consultation will explain which parts of the reading depend on the exact time.',
  },

  kanpur: {
    state: 'Uttar Pradesh',
    region: 'north',
    heading: 'Online Vedic Astrology for Kanpur Families',
    intro:
      'Kanpur grew as an industrial city on the banks of the Ganga, with leather, textiles and engineering at its core, and it is also home to IIT Kanpur. Whether you run a business in the city or study here, you can speak with Alka Chaturvedi online about your chart and your questions.',
    local:
      'Many Kanpur households take a holy dip in the Ganga on festivals such as Kartik Purnima and plan weddings in the auspicious months after Dev Uthani Ekadashi. A muhurat consultation can help families choose a date, and kundli matching can be done for both partners before the engagement.',
    focus: [
      { title: 'Family business in manufacturing', text: 'If you are expanding a leather, textile or engineering unit, a forecast can look at the timing of growth periods in your chart.', service: 'f' },
      { title: 'Engineering and higher studies', text: 'Students considering a master’s abroad or a job offer after graduation can discuss timing through a forecast.', service: 'f' },
      { title: 'Choosing a wedding date', text: 'A muhurat for the wedding can be shortlisted around the families’ preferred months.', service: 'u' },
    ],
    tip: 'If you were born at home rather than in a hospital, the time noted by elders is fine to use. Mention it was a home birth so the reading can take any uncertainty into account.',
  },

  nagpur: {
    state: 'Maharashtra',
    region: 'west',
    heading: 'Nagpur Astrology Consultations Online – Marathi, Hindi or English',
    intro:
      'Nagpur sits close to the geographical centre of India — the Zero Mile Stone is here — and the Orange City connects Vidarbha with the rest of the country. You can consult Alka Chaturvedi by phone or video from Nagpur in Marathi, Hindi or English, so the conversation can happen in the language you think in.',
    local:
      'Vidarbha families celebrate Gudi Padwa, Ganeshotsav and Dussehra, and many still look for an auspicious muhurat for weddings and griha pravesh. If your family has a pandit, a consultation can complement that advice with a detailed look at your own chart.',
    focus: [
      { title: 'Marathi-language consultation', text: 'Speak in Marathi if you prefer. A birth-chart reading is easier to follow in the language you are most comfortable in.', service: 'b' },
      { title: 'Agriculture and trade decisions', text: 'Many Vidarbha families are linked to farming, oranges or trade. A forecast can look at the year ahead for major decisions.', service: 'f' },
      { title: 'Engagement and wedding matching', text: 'Kundli matching for both partners can be done before the families fix the engagement.', service: 'm' },
    ],
    tip: 'If you were born in a nearby town such as Wardha, Bhandara or Chandrapur and later moved to Nagpur, use the town of birth, not where you live now.',
  },

  indore: {
    state: 'Madhya Pradesh',
    region: 'central',
    heading: 'Online Astrologer for Indore, Madhya Pradesh’s Commercial Hub',
    intro:
      'Indore is often called the commercial capital of Madhya Pradesh, and it has repeatedly been ranked India’s cleanest city in the Swachh Survekshan survey. With busy markets in Rajwada and Sarafa and a growing education sector, many people here juggle business and family responsibilities. Consult Alka Chaturvedi online by phone or video at a time that suits you.',
    local:
      'Indore families celebrate Rangpanchami with a city-wide procession, and the Ahilya Bai Holkar legacy is a source of local pride. Weddings and new business openings are commonly timed by muhurat. A consultation can help you choose suitable dates or understand the reasoning behind a date already suggested.',
    focus: [
      { title: 'Traders and shop owners', text: 'A muhurat for opening a shop, starting a new financial year in the books or launching a product can be chosen with your chart in mind.', service: 'u' },
      { title: 'Students in coaching and colleges', text: 'Indore attracts students from across MP. A forecast can look at timing for exams, admissions and first jobs.', service: 'f' },
      { title: 'Understanding manglik dosha', text: 'If a match has been flagged as manglik, a full kundli comparison explains what it means in both charts.', service: 'm' },
    ],
    tip: 'Hospital birth certificates in Madhya Pradesh sometimes give only the date. Ask your parents or the hospital for the time if you can — even a time to the nearest half-hour is useful.',
  },
};
