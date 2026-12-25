/**
 * Mumbai area pages: /astrologer-in-<slug>/. People here can visit the one office in Chakala, Andheri East.
 * Rules: say where the office really is, never imply a branch in the area, no travel times, no invented clients.
 * Each area: title, description, intro[], route[], topics[[heading, text, service slug]×3], faqs[[q,a]×4], near[slugs].
 */
const A = (slug, area, d) => ({ slug, area, ...d });

module.exports = [
  A('andheri', 'Andheri', {
    title: 'Astrologer in Andheri East & West | Alka Chaturvedi',
    description: 'Astrologer in Andheri: meet Alka Chaturvedi at the Planets At Play office in Chakala, Andheri East, for kundali reading, matching, career and muhurat.',
    intro: [
      'If you want an astrologer in Andheri whom you can meet across a table, this is the home ground of Planets At Play. Alka Chaturvedi consults at OIA House in Chakala, Andheri East, by appointment.',
      'You can come from the offices around Chakala and MIDC before or after work, or cross over from Andheri West. If the flyovers defeat you that day, the same consultation can take place by phone or video.',
    ],
    route: [
      'From Andheri West, take Metro Line 1 from Versova, D.N. Nagar or Azad Nagar towards Ghatkopar. Western Express Highway and Chakala (J.B. Nagar) are the stations on the Chakala side.',
      'From Andheri railway station, change to Metro Line 1 or take an auto from the east side to Cardinal Gracious Road.',
    ],
    topics: [
      ['Uneven Income in Film and Media', 'Andheri West is full of actors, editors, writers and crew who live from project to project. A career reading looks at which months are better for pitching and which are better for saving, without promising the next role.', 'career-prediction-astrology'],
      ['Office Jobs Near SEEPZ and MIDC', 'Night shifts, appraisals and transfers are regular questions on the east side. Bring the actual choice, such as two offers or a new shift, so that the reading has something definite to answer.', 'forecast'],
      ['Leaving Rent for a Home of Your Own', 'Moving from a shared flat to your own home usually raises two questions: is the layout sensible, and when should we move in? Both can be discussed with the floor plan in hand.', 'vastu-consultant-in-mumbai'],
    ],
    faqs: [
      ['Where is the astrologer’s office in Andheri?', 'The office is at 501-502, OIA House, 470 Cardinal Gracious Road, Chakala, Andheri East, Mumbai 400099.'],
      ['Is the office in Andheri East or Andheri West?', 'It is in Andheri East, in Chakala. People from Andheri West can use Metro Line 1 to cross over.'],
      ['Can I walk in without an appointment?', 'Please book first. Your chart is prepared before you arrive, and that needs your birth details in advance.'],
      ['Can I meet the astrologer after office hours?', 'Ask for a suitable time when you call. Slots depend on the day, and a phone or video session is another option.'],
    ],
    near: ['vile-parle', 'juhu', 'powai', 'goregaon'],
  }),
  A('bandra', 'Bandra', {
    title: 'Astrologer in Bandra | Kundali, Career & Relationships',
    description: 'Looking for an astrologer in Bandra? Consult Alka Chaturvedi by video from home or in person at her Andheri East office for career, love and marriage.',
    intro: [
      'People searching for an astrologer in Bandra usually want two things: privacy and a straight answer. Alka Chaturvedi offers both, by video from your home or in person at her office in Chakala, Andheri East.',
      'There is no Planets At Play branch in Bandra. The office is north along the Western Express Highway, close enough for a planned visit.',
    ],
    route: [
      'From Bandra station, take a Western line train to Andheri and change to Metro Line 1 towards Ghatkopar.',
      'From Bandra Kurla Complex, Metro Line 3 runs to Marol Naka, where you change to Line 1 towards Versova for Chakala (J.B. Nagar).',
    ],
    topics: [
      ['Founders and Finance Staff at BKC', 'A senior role or a young company can swallow a whole life. Alka Chaturvedi is a chartered accountant too, so a conversation about equity, partners or a move out of banking does not need a glossary.', 'career-prediction-astrology'],
      ['Relationships That Do Not Follow a Script', 'Living apart, marrying later, or marrying across communities: the reading looks at the two people involved. It does not judge the choice.', 'relationship-guidance'],
      ['Creative Work and Being Seen', 'Designers, musicians and restaurant owners often ask when to launch. A muhurat can be chosen from the dates that your lease, permits and team allow.', 'muhurat'],
    ],
    faqs: [
      ['Is there a Planets At Play office in Bandra?', 'No. The only office is in Chakala, Andheri East. Bandra residents can visit it or consult by phone or video.'],
      ['How do I reach the office from BKC?', 'Take Metro Line 3 to Marol Naka and change to Line 1 towards Versova, or drive up the Western Express Highway.'],
      ['Can I keep my consultation private?', 'Yes. Your birth details and questions are treated as confidential, and a video session means nobody sees you visit.'],
      ['Can you read charts for an inter-community marriage?', 'Yes. Matching uses the birth details of both partners, whatever community or religion they come from.'],
    ],
    near: ['santacruz', 'juhu', 'dadar', 'vile-parle'],
  }),
  A('juhu', 'Juhu', {
    title: 'Astrologer in Juhu | Consult Alka Chaturvedi',
    description: 'Astrologer for people in Juhu and JVPD: private Vedic consultations with Alka Chaturvedi at her Andheri East office, or by phone and video from home.',
    intro: [
      'An astrologer in Juhu is often asked to advise a whole household: grandparents, a family firm and children who may be studying overseas. Alka Chaturvedi reads each chart on its own and then talks about how they affect one another.',
      'Her office is in Chakala, Andheri East, across the railway line from Juhu. Older family members who would rather not travel can join by video.',
    ],
    route: [
      'Juhu has no railway station of its own. From JVPD, the closest part of Metro Line 1 is around D.N. Nagar and Azad Nagar; ride towards Ghatkopar and get off on the Chakala side.',
      'By car, cross to the east side through Vile Parle or Andheri and continue to Cardinal Gracious Road.',
    ],
    topics: [
      ['Family Businesses and the Next Generation', 'Handing over a business is partly law, partly money and partly temperament. Reading the charts of a parent and child together can make the last part easier to discuss.', 'career-prediction-astrology'],
      ['Children Studying Abroad', 'Parents in Juhu often ask whether a child will settle overseas or come home. The reading considers distance, timing and the pull of home.', 'overseas-travel-settlement'],
      ['Old Bungalows and Redeveloped Flats', 'Leaving a family home for a new tower changes how everyone lives. Share the plan early, while the interior layout can still be altered.', 'vastu-consultant-in-mumbai'],
    ],
    faqs: [
      ['Do you have an office in Juhu?', 'No. The office is in Chakala, Andheri East. Phone and video consultations are available from Juhu.'],
      ['Will the astrologer come to my home in Juhu?', 'Consultations normally take place at the office, by phone or by video. Please call to ask about anything different.'],
      ['Can several family members be read in one appointment?', 'Mention everyone when you book, so that the time needed and the fee can be confirmed beforehand.'],
      ['Can my parents join on video while I visit the office?', 'Ask when you book. It helps to know who will be joining and which charts to prepare.'],
    ],
    near: ['vile-parle', 'santacruz', 'andheri', 'bandra'],
  }),
  A('powai', 'Powai', {
    title: 'Astrologer in Powai | Career, Marriage & Vastu Help',
    description: 'Astrologer for Powai, Hiranandani and Chandivali: consult Alka Chaturvedi at nearby Andheri East or online for career moves, kundali matching and Vastu.',
    intro: [
      'If you need an astrologer in Powai, you do not have to go far. The Planets At Play office is in Chakala, Andheri East, on the other side of Saki Naka.',
      'Alka Chaturvedi trained in accounts before she took up astrology, and people from technical backgrounds tend to like the way she explains a chart: what is being read, why it matters and how sure one can be.',
    ],
    route: [
      'Powai is not on the suburban railway. Go to Saki Naka and take Metro Line 1 towards Versova; Chakala (J.B. Nagar) comes after Marol Naka and Airport Road.',
      'By road, use Saki Vihar Road or the Jogeshwari–Vikhroli Link Road and then turn towards Chakala.',
    ],
    topics: [
      ['Start-up or Steady Salary', 'With a large institute and many young companies nearby, Powai hears this question daily. The chart can compare your fit for risk and for structure. Your savings should have a vote as well.', 'career-prediction-astrology'],
      ['Moving Abroad for Work or Study', 'If your batchmates have left and you are still deciding, a reading can look at whether the next few years favour a move or a delay.', 'overseas-travel-settlement'],
      ['Two Careers, One Marriage', 'When both partners work long hours in different cities, matching should look at daily temperament as closely as the guna score.', 'matching-of-horoscope'],
    ],
    faqs: [
      ['How far is the office from Powai?', 'It is in the neighbouring part of the suburbs, past Saki Naka. Check a map before leaving, because traffic on Saki Vihar Road changes through the day.'],
      ['Which metro station should I use from Powai?', 'Saki Naka on Line 1 is the usual choice. Ride towards Versova for Chakala (J.B. Nagar).'],
      ['I am sceptical about astrology. Can I still come?', 'Yes. Ask how each conclusion was reached. Nothing in the session asks you to stop thinking for yourself.'],
      ['Can students book a consultation?', 'Yes. Those under 18 should attend with a parent.'],
    ],
    near: ['andheri', 'ghatkopar', 'mulund', 'goregaon'],
  }),
  A('goregaon', 'Goregaon', {
    title: 'Astrologer in Goregaon | Alka Chaturvedi, Vedic Astrology',
    description: 'Astrologer for Goregaon East and West: Vedic consultations with Alka Chaturvedi in Andheri East or by phone and video. Kundali, career, home and muhurat.',
    intro: [
      'For anyone in Goregaon looking for an astrologer, Alka Chaturvedi’s office is only a short way down the Western line, in Chakala, Andheri East.',
      'You can visit for a personal consultation or speak by phone or video from home. Either way, your chart is prepared from your birth details before the session starts.',
    ],
    route: [
      'From Goregaon East, take Metro Line 7 south to Gundavali, which connects with Western Express Highway station on Line 1.',
      'From Goregaon West, use Metro Line 2A or a local train to reach Andheri, then Line 1 towards Ghatkopar.',
    ],
    topics: [
      ['Working Around Film City', 'Studio work brings early calls, late nights and gaps between projects. A yearly forecast can help you plan the gaps instead of fearing them.', 'forecast'],
      ['Corporate Parks and Career Plateaus', 'Many people reach a comfortable role in their thirties and then feel stuck. The tenth house and the current dasha are the place to start.', 'career-prediction-astrology'],
      ['Buying in a New Tower', 'New projects offer several plans on the same floor. Comparing two or three layouts before you book is more useful than correcting one afterwards.', 'vastu-consultant-in-mumbai'],
    ],
    faqs: [
      ['Is there an astrologer near Goregaon station?', 'Planets At Play is in Chakala, Andheri East, and not beside Goregaon station. You can travel by train or metro, or consult by phone.'],
      ['Which metro line goes from Goregaon to the office?', 'Line 7 from the east side to Gundavali, then Line 1 from Western Express Highway station.'],
      ['Can I get a griha pravesh date for a flat in Goregaon?', 'Yes. Share the possession date and the days when your family is free, and a suitable muhurat can be chosen.'],
      ['Can you compare floor plans before I book a flat?', 'Yes, send clear plans with north marked. The builder’s papers should be checked by a lawyer.'],
    ],
    near: ['malad', 'andheri', 'powai', 'kandivali'],
  }),
  A('malad', 'Malad', {
    title: 'Astrologer in Malad | Kundali Reading & Matching',
    description: 'Astrologer for Malad East and West. Consult Alka Chaturvedi in person in Andheri East or online about marriage matching, work shifts and family matters.',
    intro: [
      'Malad has two lives: Mindspace and its call centres on one side, and old family neighbourhoods on the other. People from both look for an astrologer in Malad, and their questions are rarely the same.',
      'Alka Chaturvedi sees clients at Chakala, Andheri East, and speaks to others by phone or video, which suits those who work through the night and sleep through the day.',
    ],
    route: [
      'From Malad West, Metro Line 2A or a Western line train will take you to Andheri; change there to Line 1 towards Ghatkopar.',
      'From Malad East, Line 7 stations such as Dindoshi and Kurar connect to Gundavali, beside Western Express Highway station.',
    ],
    topics: [
      ['Night Shifts and Home Life', 'When one partner works nights, small misunderstandings grow. A relationship reading looks at temperament and at the present phase, so you can tell tiredness from trouble.', 'relationship-guidance'],
      ['Families Arranging a Marriage', 'Bring both sets of birth details and the questions that worry the elders. Mangal Dosha and Nadi Dosha are explained in plain language, along with their exceptions.', 'matching-of-horoscope'],
      ['A First Birth Chart for a Child', 'Many parents want a chart made soon after a birth. The reading describes nature and aptitude. It does not hand down a verdict on a child’s future.', 'birth-chart-reading'],
    ],
    faqs: [
      ['Do you have a branch in Malad?', 'No. There is one office, in Chakala, Andheri East. Malad residents can visit or consult online.'],
      ['I work night shifts. Can I book a daytime call?', 'Yes, tell the team which hours suit you and they will look for a slot.'],
      ['How do I travel from Malad East to the office?', 'Take Metro Line 7 to Gundavali, then Line 1 from the connected Western Express Highway station.'],
      ['Can you prepare a newborn’s kundli?', 'Yes. Use the birth time noted by the hospital, along with the date and place.'],
    ],
    near: ['kandivali', 'goregaon', 'borivali', 'andheri'],
  }),
  A('kandivali', 'Kandivali', {
    title: 'Astrologer in Kandivali | Vedic Consultation by Appointment',
    description: 'Astrologer for Kandivali, Thakur Village and Charkop: meet Alka Chaturvedi in Andheri East or talk by phone or video about family, work and marriage.',
    intro: [
      'Families looking for an astrologer in Kandivali often come with a list: a daughter’s match, a son’s course, a father’s business. It is better to choose the one or two questions that cannot wait.',
      'Alka Chaturvedi will take those first. You can see her in Chakala, Andheri East, or keep the whole family around one screen for a video call.',
    ],
    route: [
      'From Thakur Village and Kandivali East, Metro Line 7 runs from Akurli and Poisar to Gundavali for Line 1.',
      'From Charkop and Kandivali West, take Line 2A towards Andheri West and change at D.N. Nagar to Line 1.',
    ],
    topics: [
      ['Choosing a Stream After Class Ten', 'Science, commerce or arts causes more arguments than any planet. A chart can add a view on aptitude, to be placed beside marks and what the student enjoys.', 'career-prediction-astrology'],
      ['Small Family Businesses', 'Traders and shop owners ask about a new line, a new partner or a second shop. Dates can be suggested once the numbers make sense.', 'muhurat'],
      ['Living With In-Laws', 'Joint homes have their own weather. Relationship guidance can help you see which clashes are about nature and which are only about space.', 'relationship-guidance'],
    ],
    faqs: [
      ['Where can I meet the astrologer if I live in Kandivali?', 'At the Planets At Play office in Chakala, Andheri East, by appointment. There is no office in Kandivali.'],
      ['Can the whole family join a video consultation?', 'Yes. Decide who will speak first and which charts you want to discuss.'],
      ['How do I reach the office from Charkop?', 'Use Metro Line 2A, change at D.N. Nagar to Line 1 and travel towards Ghatkopar.'],
      ['How many questions can I ask in one session?', 'Start with the one or two that matter most. The time is better spent on depth than on a long list.'],
    ],
    near: ['borivali', 'malad', 'goregaon', 'andheri'],
  }),
  A('borivali', 'Borivali', {
    title: 'Astrologer in Borivali | Kundali, Muhurat & Vastu',
    description: 'Astrologer for Borivali East and West: consult Alka Chaturvedi in Andheri East or online for kundali matching, redevelopment moves, muhurat and Vastu.',
    intro: [
      'Borivali is a place where people stay for decades, so a search for an astrologer in Borivali is often about a turning point: a wedding, retirement or a building going into redevelopment.',
      'Alka Chaturvedi offers consultations at her Chakala, Andheri East office. If the journey is long for you, a phone or video session covers the same ground.',
    ],
    route: [
      'Fast Western line trains connect Borivali with Andheri. From there, take Metro Line 1 towards Ghatkopar.',
      'From Borivali East, Metro Line 7 runs down the highway to Gundavali. From Borivali West, Line 2A runs towards Andheri West.',
    ],
    topics: [
      ['When Your Society Is Redeveloped', 'You may move out for some years and then into a home with a different plan. A muhurat can be picked for each move, and the new layout can be reviewed when the drawings are ready.', 'vastu-consultant-in-mumbai'],
      ['Life After Retirement', 'Retirement raises questions about purpose, health routines and living near children. A forecast gives a gentle shape to the coming year. Medical matters stay with your doctor.', 'forecast'],
      ['Traditional Wedding Dates', 'Gujarati, Marathi and other families follow different customs and calendars. Tell us yours, and the dates to avoid, before a muhurat is chosen.', 'muhurat'],
    ],
    faqs: [
      ['Is there a Planets At Play centre in Borivali?', 'No. The only office is in Chakala, Andheri East. Online sessions are available from Borivali.'],
      ['Can senior citizens consult by phone?', 'Yes. A phone consultation needs no app, and a family member can sit beside them.'],
      ['Can you suggest a date for shifting during redevelopment?', 'Yes. Share the period given by the society and the builder, and a suitable day can be found within it.'],
      ['Do you follow the Gujarati or Marathi calendar?', 'A muhurat is worked out from the Panchang. Tell us the customs your family follows so they can be respected.'],
    ],
    near: ['kandivali', 'malad', 'goregaon', 'andheri'],
  }),
  A('vile-parle', 'Vile Parle', {
    title: 'Astrologer in Vile Parle | Near Andheri East Office',
    description: 'Astrologer for Vile Parle East and West: consult Alka Chaturvedi in neighbouring Andheri East, in English, Hindi or Marathi, or by phone and video.',
    intro: [
      'Vile Parle sits next door to Andheri, which makes it one of the easier places from which to visit Planets At Play. If you are looking for an astrologer in Vile Parle, the office is in Chakala, Andheri East.',
      'Consultations are held in Marathi, Hindi or English. Many Parle families have a patrika drawn up years ago; bring it along, and it can be compared with a freshly calculated chart.',
    ],
    route: [
      'Andheri is the next station north on the Western line. Change there to Metro Line 1 towards Ghatkopar.',
      'By road from Vile Parle East, take the Western Express Highway north and turn off for Chakala.',
    ],
    topics: [
      ['Reading an Old Patrika', 'Handwritten charts sometimes carry a rounded birth time or an old place name. The first job is to check the basics. Only then does it make sense to interpret them.', 'birth-chart-reading'],
      ['College Years and After', 'With so many colleges nearby, students ask about entrance exams, internships and changing course. A session works best when the student speaks, not only the parents.', 'career-prediction-astrology'],
      ['Patrika Matching in Marathi', 'If elders at home are more comfortable in Marathi, the matching can be explained in Marathi, including gun milan, Mangal and Nadi.', 'matching-of-horoscope'],
    ],
    faqs: [
      ['Can I consult in Marathi?', 'Yes. Alka Chaturvedi consults in Marathi, Hindi and English.'],
      ['Can you read a patrika made by another astrologer?', 'Yes. Bring it or send a clear photo. The birth details will be checked again before it is read.'],
      ['How do I get from Vile Parle to the office?', 'Go one stop to Andheri by train and take Metro Line 1, or take an auto or cab to Chakala.'],
      ['Is the office in Vile Parle?', 'No, it is in Chakala, Andheri East, the neighbouring suburb.'],
    ],
    near: ['andheri', 'santacruz', 'juhu', 'bandra'],
  }),
  A('santacruz', 'Santacruz', {
    title: 'Astrologer in Santacruz | Consult in Person or Online',
    description: 'Astrologer for Santacruz East and West: meet Alka Chaturvedi in Andheri East or speak by video about marriage, travel, career changes and property.',
    intro: [
      'Between the airport, the university campus at Kalina and the markets of Santacruz West, there is always someone arriving, leaving or starting again. Those are the moments when people look for an astrologer in Santacruz.',
      'Alka Chaturvedi consults in Chakala, Andheri East, and online. You will need your date, time and place of birth, and one clear question.',
    ],
    route: [
      'Take a Western line train to Andheri and change to Metro Line 1 towards Ghatkopar.',
      'Metro Line 3 also serves Santacruz. Ride north to Marol Naka and change to Line 1 towards Versova.',
    ],
    topics: [
      ['Airline and Hotel Careers', 'Rosters make it hard to plan a marriage, a course or even a holiday. A forecast can mark the steadier months, and a phone session can fit between duties.', 'forecast'],
      ['Research, Teaching or Industry', 'Postgraduates at a crossroads can bring both paths to the reading and ask how the chart responds to each one.', 'career-prediction-astrology'],
      ['Starting Again After Separation', 'A second beginning deserves a calm reading. The aim is to understand what you need now, without reopening every old argument.', 'relationship-guidance'],
    ],
    faqs: [
      ['Do you have an office in Santacruz?', 'No. In-person sessions take place in Chakala, Andheri East.'],
      ['Which metro goes from Santacruz towards the office?', 'Line 3 goes to Marol Naka, where you change to Line 1 for Chakala (J.B. Nagar).'],
      ['Can I book a session between flights or shifts?', 'Share your roster when you call. A phone or video slot is usually the simplest choice.'],
      ['Can I ask about a second marriage?', 'Yes. The reading looks at your chart as it stands today, along with your prospective partner’s if they agree.'],
    ],
    near: ['bandra', 'vile-parle', 'juhu', 'andheri'],
  }),
  A('dadar', 'Dadar', {
    title: 'Astrologer in Dadar | Patrika Matching & Muhurat',
    description: 'Astrologer for Dadar, Matunga and Shivaji Park: patrika matching, wedding muhurat and career guidance from Alka Chaturvedi in Andheri East or online.',
    intro: [
      'Half of Mumbai comes to Dadar to buy wedding sarees and flowers, so it is natural that a search for an astrologer in Dadar is often about marriage: does the patrika match, and which date should we fix?',
      'Alka Chaturvedi answers those questions, and many others, from her office in Chakala, Andheri East, or by phone and video in Marathi, Hindi or English.',
    ],
    route: [
      'Take a Western line train from Dadar to Andheri, then Metro Line 1 towards Ghatkopar.',
      'Or use Metro Line 3 from Dadar to Marol Naka and change to Line 1 towards Versova.',
    ],
    topics: [
      ['Match First, Muhurat Next', 'Finish the matching before you call the hall. A date is chosen from both charts, so it cannot be fixed properly until the match is settled.', 'matching-of-horoscope'],
      ['When Halls Have Only a Few Dates', 'Popular halls fill early. Send the dates the hall can offer, and the best among them can be marked. That is quicker than asking for a perfect date nobody can book.', 'muhurat'],
      ['Old Buildings, New Rooms', 'Homes in older Dadar buildings have long passages and shared walls. Vastu advice here is mostly about use of space, light and storage.', 'vastu-consultant-in-mumbai'],
    ],
    faqs: [
      ['Is there a Planets At Play office in Dadar?', 'No. The office is in Chakala, Andheri East. You can also consult by phone or video.'],
      ['Can you choose from dates our wedding hall has given?', 'Yes. Send the list with both sets of birth details, and the more suitable dates can be pointed out.'],
      ['Is patrika matching the same as kundali matching?', 'Yes. Patrika is the Marathi word commonly used for the birth chart.'],
      ['How do I reach Chakala from Dadar?', 'Go by train to Andheri and change to Metro Line 1, or take Line 3 to Marol Naka and change there.'],
    ],
    near: ['worli', 'bandra', 'south-mumbai', 'chembur'],
  }),
  A('worli', 'Worli', {
    title: 'Astrologer in Worli & Lower Parel | Alka Chaturvedi',
    description: 'Astrologer for Worli, Lower Parel and Prabhadevi: discreet consultations with Alka Chaturvedi by video, or in person at her office in Andheri East.',
    intro: [
      'The old mill lands around Worli and Lower Parel now hold offices, studios and very tall homes. Someone looking for an astrologer in Worli is usually short of time, so the session has to be prepared well.',
      'Send your birth details and your question in advance. Alka Chaturvedi studies the chart first, and the appointment, by video or at Chakala, Andheri East, is spent on answers.',
    ],
    route: [
      'Metro Line 3 has stations at Worli and Acharya Atre Chowk. Ride north to Marol Naka and change to Line 1 towards Versova.',
      'From Lower Parel, take a Western line train to Andheri and change to Line 1 towards Ghatkopar.',
    ],
    topics: [
      ['Leadership Roles and Their Cost', 'A bigger title may bring travel, politics and less sleep. A career reading weighs the role against the period you are in, and against the rest of your life.', 'career-prediction-astrology'],
      ['High-Rise Homes', 'On the fortieth floor you cannot move a shaft or a column. Vastu guidance looks at beds, desks, kitchen use and the entrance.', 'vastu-consultant-in-mumbai'],
      ['Signing, Launching, Announcing', 'If the date is yours to choose, a muhurat can narrow it down. If the contract has fixed it, there is no need to worry about it.', 'muhurat'],
    ],
    faqs: [
      ['Do you offer consultations in Worli?', 'Worli residents can consult by phone or video, or visit the office in Chakala, Andheri East. There is no Worli office.'],
      ['Can I send my questions before the session?', 'Yes, please do. It lets the chart be studied with your question in mind.'],
      ['Is a written report available?', 'Yes. The Written Astrology Package gives you a detailed report as a PDF.'],
      ['How do I get to the office from Lower Parel?', 'Take the Western line to Andheri and then Metro Line 1, or use Line 3 to Marol Naka.'],
    ],
    near: ['dadar', 'south-mumbai', 'bandra', 'santacruz'],
  }),
  A('ghatkopar', 'Ghatkopar', {
    title: 'Astrologer in Ghatkopar | One Metro Ride Away',
    description: 'Astrologer for Ghatkopar East and West: take Metro Line 1 to meet Alka Chaturvedi in Andheri East, or consult online on business, marriage and dates.',
    intro: [
      'If you are looking for an astrologer in Ghatkopar, you can reach Planets At Play without changing trains. Metro Line 1 starts at Ghatkopar and runs to the Chakala side of Andheri East, where the office is.',
      'Alka Chaturvedi is also a chartered accountant. For Ghatkopar’s many traders and business families, that makes talk of partners, stock and expansion much easier.',
    ],
    route: [
      'Board Metro Line 1 at Ghatkopar towards Versova. Chakala (J.B. Nagar) comes after Marol Naka and Airport Road.',
      'By road, the Andheri–Ghatkopar Link Road passes through Saki Naka towards Andheri East.',
    ],
    topics: [
      ['Partnerships Between Relatives', 'Brothers and cousins in one business seldom put their doubts in writing. Reading the charts side by side can open the talk that the partnership deed has avoided.', 'career-prediction-astrology'],
      ['Opening a Shop on a Good Day', 'A new shop, a new account book or a new godown can each have its own muhurat. Festival dates fill quickly, so ask early.', 'muhurat'],
      ['Matching for Gujarati and Jain Families', 'Customs vary from family to family. Say which ones you follow, and the matching can concentrate on what your elders will ask.', 'matching-of-horoscope'],
    ],
    faqs: [
      ['Is there a direct metro from Ghatkopar to the office?', 'Yes. Line 1 runs from Ghatkopar to Chakala (J.B. Nagar) without a change. Confirm the last stretch on a map.'],
      ['Can you suggest a muhurat for a new shop?', 'Yes. Share the owner’s birth details, the location and the range of dates.'],
      ['Can business partners come together?', 'Yes, and both charts can be prepared if you send the details when booking.'],
      ['Do you have a Ghatkopar branch?', 'No. The office is in Chakala, Andheri East.'],
    ],
    near: ['powai', 'chembur', 'mulund', 'andheri'],
  }),
  A('chembur', 'Chembur', {
    title: 'Astrologer in Chembur | Vedic Astrology & Matching',
    description: 'Astrologer for Chembur, Deonar and Tilak Nagar: consult Alka Chaturvedi in Andheri East or online for porutham, kundali matching, career and home.',
    intro: [
      'Chembur brings together Tamil, Sindhi, Punjabi, Marathi and Malayali families, and each has its own way of asking for a horoscope. An astrologer in Chembur has to listen to the custom before opening the chart.',
      'Alka Chaturvedi studied in both Mumbai and Chennai. She consults at Chakala, Andheri East, and by phone or video.',
    ],
    route: [
      'Take the Harbour line to Kurla, change to the Central line for Ghatkopar and board Metro Line 1 towards Versova.',
      'By road, the Santacruz–Chembur Link Road joins the Western Express Highway side of the city.',
    ],
    topics: [
      ['Porutham and Guna Milan', 'South Indian families often compare ten poruthams, while many northern families count 36 gunas. If a match joins two traditions, say so, and both concerns can be addressed.', 'matching-of-horoscope'],
      ['Homes Near the Old Colonies', 'Plots and older societies in Chembur are being rebuilt. Bring the proposed plan before the agreement is signed and changes become difficult.', 'vastu-consultant-in-mumbai'],
      ['Health Worries in the Family', 'A chart cannot diagnose anyone. If illness is on your mind, see a doctor first. A forecast can then help you plan family duties around treatment.', 'forecast'],
    ],
    faqs: [
      ['Can you match charts from two different traditions?', 'Yes. Tell us which method each family follows, and the results can be explained to both sides.'],
      ['Where did Alka Chaturvedi study astrology?', 'She trained at Bhavan’s in Mumbai and the K.P. Stellar Institute in Chennai.'],
      ['How do I travel from Chembur to the office?', 'Go through Kurla to Ghatkopar and take Metro Line 1, or drive over the Santacruz–Chembur Link Road.'],
      ['Is there an office in Chembur?', 'No. The only office is in Chakala, Andheri East.'],
    ],
    near: ['ghatkopar', 'dadar', 'powai', 'mulund'],
  }),
  A('mulund', 'Mulund', {
    title: 'Astrologer in Mulund | Birth Chart & Marriage Advice',
    description: 'Astrologer for Mulund East and West, Bhandup and nearby: Alka Chaturvedi by phone, video or in person at Andheri East for marriage, work and family.',
    intro: [
      'From Mulund, crossing to the western suburbs can take up half a day. So if you are looking for an astrologer in Mulund, begin with a phone or video consultation and visit when there is a good reason to.',
      'Alka Chaturvedi’s office is in Chakala, Andheri East. A family matching session is one of those good reasons, as elders often prefer to sit together.',
    ],
    route: [
      'Take a Central line train to Ghatkopar and change to Metro Line 1 towards Versova.',
      'By car, the Jogeshwari–Vikhroli Link Road is the usual way across to Andheri.',
    ],
    topics: [
      ['Long Commutes and a Better Job', 'A shorter journey can be worth as much as a raise. When you compare offers, include the travel and ask about the timing of the move.', 'career-prediction-astrology'],
      ['Matching With a Family in Another City', 'If one side lives in Pune, Nashik or abroad, both families can join the same video call and hear the same explanation.', 'matching-of-horoscope'],
      ['Reading Your Own Chart First', 'People often begin with a partner’s chart or a child’s. Your own birth chart explains why the question worries you, which is a good place to start.', 'birth-chart-reading'],
    ],
    faqs: [
      ['Is an online session as detailed as an in-person one?', 'Yes. The chart and its preparation are the same. The difference is only in how you talk.'],
      ['What is the easiest route from Mulund to the office?', 'By public transport, go to Ghatkopar on the Central line and take Metro Line 1.'],
      ['Can two families join one video call for matching?', 'Yes. Share both sets of birth details and agree on a time together before you book.'],
      ['Do you have an astrologer’s office in Mulund?', 'No. In-person consultations take place only in Chakala, Andheri East.'],
    ],
    near: ['ghatkopar', 'powai', 'chembur', 'andheri'],
  }),
  A('south-mumbai', 'South Mumbai', {
    title: 'Astrologer in South Mumbai | Colaba to Malabar Hill',
    description: 'Astrologer for families in South Mumbai, Colaba to Malabar Hill: private video consultations with Alka Chaturvedi, or visits to her Andheri East office.',
    intro: [
      'An astrologer in South Mumbai is often introduced by a family friend, after a quiet word. If nobody has introduced you to one, start with the facts: Alka Chaturvedi is a Vedic astrologer and chartered accountant, and she publishes her fees.',
      'Her office is in Chakala, Andheri East. From Colaba, Fort, Marine Lines or Malabar Hill, most people will find a video consultation the simplest.',
    ],
    route: [
      'Metro Line 3 runs from Cuffe Parade through Churchgate and CSMT to Marol Naka. Change there to Line 1 towards Versova.',
      'Western line trains run from Churchgate to Andheri, where you change to Metro Line 1.',
    ],
    topics: [
      ['Inheritance and Family Property', 'When property is shared between siblings, a reading may help you prepare for the talk. Title, wills and tax belong with your lawyer and accountant.', 'birth-chart-reading'],
      ['Established Firms, New Directions', 'A decades-old trading house and a new venture need different timing. The charts of those who will run it are more useful than the name on the door.', 'career-prediction-astrology'],
      ['Sons and Daughters Living Overseas', 'Parents ask whether to invest in a home here for children who may never return. A settlement reading can bring some clarity to that talk.', 'overseas-travel-settlement'],
    ],
    faqs: [
      ['Is there an office in South Mumbai?', 'No. There is one office, in Chakala, Andheri East. Video and phone sessions are available.'],
      ['How do I reach the office from Churchgate?', 'Take Metro Line 3 to Marol Naka and change to Line 1, or take the Western line to Andheri.'],
      ['Are the consultation fees fixed?', 'The fees for the three consultation plans are published on this website. Anything different is confirmed before you book.'],
      ['Can you advise on a will or property dispute?', 'No. That needs a lawyer. A reading can only help you reflect on timing and family relationships.'],
    ],
    near: ['worli', 'dadar', 'bandra', 'santacruz'],
  }),
];
