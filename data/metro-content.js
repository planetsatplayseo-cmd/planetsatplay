/**
 * Extra content for the priority metro pages (/astrologer-in-<city>/), on top of data/location-content.
 * Each city gets its own description, three in-depth sections and six FAQs used nowhere else on the site.
 *
 * Rules: consultations in these cities are online only (no local office), no invented client numbers,
 * reviews or outcomes, and nothing copied from one city to another with the name swapped.
 */
module.exports = {
  delhi: {
    description: 'Consult Alka Chaturvedi, born and raised in Delhi, online by phone or video. Kundli reading, marriage matching, career and muhurat guidance for Delhi NCR.',
    guide: [
      {
        title: 'An astrologer who grew up in Delhi',
        text: 'Alka Chaturvedi was born and raised in Delhi and now practises in Mumbai. For families in Delhi, Gurugram, Noida, Ghaziabad and Faridabad that means less explaining: the pressure of a government-service household, a family business in the old markets or a wedding spread over three functions is familiar ground. She is also a chartered accountant by profession, which helps when the question is about a business, a partnership or money.',
      },
      {
        title: 'Kundli matching for Delhi NCR families',
        text: 'North Indian families usually begin with the Ashtakoot score out of 36. The number is a starting point, not a verdict. A full matching also checks Mangal Dosha in both charts, the seventh house and its lord, and whether the running dashas of the two people support a marriage in the period you have in mind. Both sets of parents can join the same video call from different homes.',
      },
      {
        title: 'Planning around Kharmas and Dev Uthani Ekadashi',
        text: 'Most Delhi families avoid weddings during Chaturmas and again during Kharmas, roughly mid-December to mid-January. Dates therefore bunch up after Dev Uthani Ekadashi and from late January, and venues go quickly. Ask for a muhurat shortlist before you pay a banquet deposit, so that the venue is chosen to fit the date and not the other way round.',
      },
    ],
    faqs: [
      { q: 'Is Alka Chaturvedi from Delhi?', a: 'Yes, she was born and raised in Delhi. She now practises at Planets At Play in Andheri East, Mumbai, and consults people in Delhi by phone or video.' },
      { q: 'Can people in Gurugram, Noida and Ghaziabad also book?', a: 'Yes. Online consultations are open to everyone in Delhi NCR, including Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad. The process and fees are the same.' },
      { q: 'Can both families join a kundli matching call from different parts of Delhi?', a: 'Yes. On a video call, both families can join from separate locations. Share the birth details of both partners beforehand so the charts are ready.' },
      { q: 'Which months do Delhi families usually avoid for weddings?', a: 'Many avoid Chaturmas, the four months before Dev Uthani Ekadashi, and Kharmas, from about mid-December to mid-January. Exact dates change each year, so check the panchang for your year.' },
      { q: 'Can I ask about UPSC, SSC or other government exam attempts?', a: 'Yes. A forecast can look at the dasha and transits around your attempt. It cannot promise a result, and it is not a substitute for preparation.' },
      { q: 'How much does an online astrology consultation from Delhi cost?', a: 'The online consultation by phone, Google Meet or Zoom is ₹2,500. The fee is the same for every city.' },
    ],
  },

  pune: {
    description: 'Online astrologer for Pune: speak with Alka Chaturvedi in Marathi, Hindi or English by phone or video for kundli reading, patrika matching and muhurat.',
    guide: [
      {
        title: 'Patrika matching in Marathi, Hindi or English',
        text: 'In many Maharashtrian families the patrika is exchanged before the two people even meet. Guna Milan, nadi and Mangal Dosha usually decide whether talks go ahead, and a low score or a nadi dosha can stop a good match too early. Alka Chaturvedi reads both charts in full and explains, in Marathi if you prefer, what the score does and does not tell you.',
      },
      {
        title: 'Sade teen muhurat and when you need more',
        text: 'Pune households know the three and a half muhurats: Gudi Padwa, Akshaya Tritiya, Vijayadashami and the half-day of Bali Pratipada. These are considered good for new beginnings without further checking. For a wedding, a griha pravesh or a company registration that cannot wait for one of them, a personal muhurat compares the panchang with the charts of the people involved.',
      },
      {
        title: 'Online from Pune, or in person in Mumbai',
        text: 'Pune is one of the few cities on this site from which visiting the office is realistic. If you are in Mumbai for work or family, you can book an in-person session at Andheri East. For everyone else, from Hinjewadi and Wakad to Kothrud, Hadapsar and Magarpatta, the phone or video session covers the same chart and the same questions.',
      },
    ],
    faqs: [
      { q: 'Can I consult an astrologer in Marathi from Pune?', a: 'Yes. Alka Chaturvedi consults in Marathi, Hindi and English, by phone or video.' },
      { q: 'Should a couple with nadi dosha cancel the match?', a: 'Not on that point alone. Traditional texts list exceptions to nadi dosha, and the rest of both charts matters too. A full patrika matching looks at all of it before you decide.' },
      { q: 'What are the sade teen muhurat?', a: 'They are Gudi Padwa, Akshaya Tritiya, Vijayadashami and the half-day of Bali Pratipada. Maharashtrian tradition treats them as suitable for new beginnings without a separate muhurat.' },
      { q: 'Can I travel from Pune to meet Alka Chaturvedi in person?', a: 'Yes, by appointment at the Planets At Play office in Chakala, Andheri East, Mumbai. Please book before you travel.' },
      { q: 'Can students in Pune ask about courses and first jobs?', a: 'Yes. A reading can discuss natural strengths, suitable fields and the timing of the next few years. Bring two or three specific options so the session stays practical.' },
      { q: 'What does a phone or video consultation cost from Pune?', a: 'The online consultation is ₹2,500. The personal consultation plan is ₹5,100.' },
    ],
  },

  jaipur: {
    description: 'Online astrologer for Jaipur: Alka Chaturvedi on kundli matching, gemstones, vivah muhurat and family business, by phone or video in Hindi or English.',
    guide: [
      {
        title: 'Get a gemstone checked before you buy it',
        text: 'Jaipur sells some of the finest coloured stones in India, and advice about which one to wear is easy to find at the counter. A blue sapphire, ruby or yellow sapphire is chosen for the planet it represents, so what matters is the role that planet plays in your chart. A consultation looks at your ascendant and running dasha first. Sometimes the answer is that you do not need a stone.',
      },
      {
        title: 'Akha Teej, Dev Uthani and other abujh dates',
        text: 'Rajasthan holds a very large number of weddings on abujh muhurats such as Akha Teej and Dev Uthani Ekadashi, days traditionally accepted without further calculation. They are convenient, and for the same reason halls, pandits and caterers are stretched. If you want a quieter date, a personal vivah muhurat can be worked out from the panchang and the charts of the couple.',
      },
      {
        title: 'Family firms, partnerships and succession',
        text: 'Jewellery, textiles, handicrafts, hotels: much of Jaipur’s business stays in the family for generations. Questions are often about timing a new branch, bringing in a partner or handing over to the next generation. Alka Chaturvedi is a chartered accountant by profession, so a discussion about a business chart can be held in business terms. Legal and tax decisions should still go to your own advisers.',
      },
    ],
    faqs: [
      { q: 'Should I wear a neelam or pukhraj suggested by a Jaipur jeweller?', a: 'Have your birth chart checked first. A gemstone strengthens the planet it stands for, and whether that helps depends on the role of that planet in your own chart.' },
      { q: 'What is an abujh muhurat?', a: 'It is a day considered auspicious without separate calculation. In Rajasthan, Akha Teej and Dev Uthani Ekadashi are the best-known examples for weddings.' },
      { q: 'Can I consult in Hindi from Jaipur?', a: 'Yes. Consultations are held in Hindi or English, by phone, Google Meet or Zoom.' },
      { q: 'Can I get a muhurat for a new shop or showroom in Jaipur?', a: 'Yes. Share the owner’s birth details, the type of business and the range of dates that work for you, and suitable dates and times can be shortlisted.' },
      { q: 'Do you sell gemstones?', a: 'No gemstones are listed among the services on this website. The consultation covers whether a stone suits your chart; where you buy it is your choice.' },
      { q: 'What is the fee for an online consultation from Jaipur?', a: 'The online consultation by phone or video is ₹2,500, the same as for every other city.' },
    ],
  },

  bengaluru: {
    description: 'Online astrologer for Bengaluru (Bangalore): book Alka Chaturvedi by phone or video for career timing, start-up decisions, kundli matching and muhurat.',
    guide: [
      {
        title: 'Career timing for people in tech',
        text: 'A typical question from Bengaluru is not “will I get a job?” but “should I take this one?” A new offer, ESOPs against a fixed salary, an internal move, a transfer abroad. The tenth house and its lord show the kind of work that suits you, while the dasha and transits describe the period you are in. The decision is still yours. The reading gives you another way to weigh it.',
      },
      {
        title: 'Founders and co-founders',
        text: 'If you are starting a company, a consultation can look at your own chart, at how your chart relates to that of a co-founder, and at a muhurat for incorporation or launch. Alka Chaturvedi is a chartered accountant by profession, so you will not need to explain what a funding round or a partnership deed is. Please treat astrology as one input beside your financial and legal advice.',
      },
      {
        title: 'Matching when two families follow different customs',
        text: 'Many Bengaluru couples come from different states. One family may ask for Guna Milan out of 36, the other for porutham, and the two methods can appear to disagree. A full comparison of the charts goes past the scoring system to the points both traditions care about: temperament, longevity of the bond, health and the dashas that run after the wedding.',
      },
    ],
    faqs: [
      { q: 'Can I book an astrologer in Bangalore outside office hours?', a: 'Ask for a time that suits your schedule when you call or message on WhatsApp. Slots depend on availability, and all Bangalore consultations are by phone or video.' },
      { q: 'Can astrology tell me whether to join a start-up?', a: 'It can describe the period you are in and the kind of work that suits your chart. It cannot judge the company itself, so weigh it together with the offer and your finances.' },
      { q: 'How do you match horoscopes when one family uses porutham and the other Guna Milan?', a: 'Both charts are read in full instead of relying on one score. The points that both methods consider important are then explained to both families.' },
      { q: 'Can I get a muhurat for company registration or a product launch?', a: 'Yes. Share the founders’ birth details and the range of dates you can work with, and suitable times can be shortlisted.' },
      { q: 'Are consultations available in Kannada?', a: 'Not at present. Consultations are held in English, Hindi and Marathi, and most people in Bengaluru choose English.' },
      { q: 'How much is an online astrology session from Bengaluru?', a: 'The phone or video consultation is ₹2,500. A detailed written report as a PDF is ₹11,000.' },
    ],
  },

  hyderabad: {
    description: 'Online astrologer for Hyderabad and Secunderabad: Alka Chaturvedi by phone or video for jathakam reading, marriage matching, overseas moves and muhurat.',
    guide: [
      {
        title: 'Questions about going abroad',
        text: 'Hyderabad families have close ties with the United States, the Gulf, Australia and the UK, and many questions are about leaving or returning. A chart reading looks at the ninth and twelfth houses, their lords and the dasha now running to discuss whether the period favours a long-distance move. Visa decisions are made by governments, so nobody should promise you an approval date.',
      },
      {
        title: 'Reading a Telugu jathakam',
        text: 'If your family had a jathakam written at your birth, keep it in front of you during the call. The nakshatra and pada written on it are useful for checking that the chart has been cast for the right time. If the jathakam and the hospital record disagree, say so at the start, because a difference of a few minutes can change the ascendant.',
      },
      {
        title: 'Choosing dates around Ashada and Sravana',
        text: 'Telugu families generally avoid weddings in Ashada masam and look forward to the dates that open in Sravana masam. Function halls know this too. A muhurtham prepared early gives you a shortlist that suits both charts, so that you are comparing two or three good dates with venue availability, not searching for any date that is free.',
      },
    ],
    faqs: [
      { q: 'Can I consult about moving to the USA or the Gulf from Hyderabad?', a: 'Yes. A reading can discuss whether your current period supports a move and what to think through. It cannot predict or guarantee a visa decision.' },
      { q: 'I have a handwritten Telugu jathakam. Can it be used?', a: 'Yes. Share a clear photo along with your date, time and place of birth. The nakshatra and pada on it help confirm the chart.' },
      { q: 'Why do Telugu families avoid weddings in Ashada masam?', a: 'By custom, Ashada is kept free of weddings and griha pravesh. Many families wait for Sravana masam, when muhurthams resume.' },
      { q: 'Can relatives overseas join the same video call?', a: 'Yes. Google Meet and Zoom sessions can include family members in other countries. Agree on a time in IST when you book.' },
      { q: 'Are consultations available in Telugu?', a: 'Not at present. Sessions are in English, Hindi or Marathi, and a family member is welcome to join and interpret.' },
      { q: 'What does it cost to consult online from Hyderabad?', a: 'The online consultation is ₹2,500 for a phone or video session. There is no extra charge for being outside Mumbai.' },
    ],
  },

  chennai: {
    description: 'Online Vedic astrologer for Chennai: Alka Chaturvedi gives an independent second opinion on your jathagam, porutham and muhurtham by phone or video.',
    guide: [
      {
        title: 'When two panchangams give different answers',
        text: 'Chennai families sometimes find that one astrologer’s chart does not match another’s. Often the reason is the almanac: the traditional Vakya panchangam and the Thirukanitha panchangam, which follows modern astronomical calculation, can place the Moon or a planet slightly differently. If you were born close to a change of nakshatra or rasi, mention which one your jathagam was based on.',
      },
      {
        title: 'Beyond the ten poruthams',
        text: 'Porutham compares the birth stars of two people on ten points. It is quick, and it leaves a lot out: both ascendants, the seventh house, Sevvai dosham and the dashas that will run after marriage. If a good alliance has been turned down on porutham, or approved on it with doubts remaining, a comparison of the two full charts gives you more to go on.',
      },
      {
        title: 'A view from outside your circle',
        text: 'In a city where many families have consulted the same astrologer for decades, it can be hard to ask a private question. An online session with someone in Mumbai keeps the conversation separate from relatives and neighbours. Your birth details and questions are treated as confidential and are used only to prepare and hold your consultation.',
      },
    ],
    faqs: [
      { q: 'Why do two astrologers in Chennai give me different charts?', a: 'A common reason is that one used the Vakya panchangam and the other the Thirukanitha panchangam. A small difference in birth time can also change the ascendant.' },
      { q: 'Is porutham enough to decide a marriage?', a: 'It is a useful first check, but it compares only the birth stars. A full matching also studies both ascendants, the seventh house, Sevvai dosham and the coming dashas.' },
      { q: 'Can I get a second opinion on my jathagam?', a: 'Yes. Share your birth date, time and place, and a photo of the jathagam if you have it. You do not have to tell your regular astrologer.' },
      { q: 'Is the consultation held in Tamil?', a: 'Not at present. Sessions are in English, Hindi or Marathi. Most clients in Chennai would use English, and a family member can join to interpret.' },
      { q: 'Does Alka Chaturvedi offer Nadi leaf reading?', a: 'No. The consultations are based on your birth chart in the Vedic system, not on palm-leaf readings.' },
      { q: 'How much does an online consultation from Chennai cost?', a: 'A phone or video consultation is ₹2,500, the same as in every other city.' },
    ],
  },

  kolkata: {
    description: 'Online astrologer for Kolkata: consult Alka Chaturvedi by phone or video on your kosthi, marriage matching, career moves and wedding dates.',
    guide: [
      {
        title: 'Old kosthis and Calcutta Time',
        text: 'Kolkata kept its own local time, about 24 minutes ahead of Indian Standard Time, until 1948. If you are asking about a parent’s or grandparent’s chart from before then, the birth time on the kosthi may be in Calcutta Time. Left uncorrected, that is enough to shift the ascendant. Mention the year and the source of the time when you book, so it can be checked first.',
      },
      {
        title: 'Which panjika does your family follow?',
        text: 'Bengali households are loyal to their panjika. Those based on the Surya Siddhanta and those following the Bisuddha Siddhanta can list different tithi timings, which is why two relatives may both be sure of different wedding dates. A muhurat consultation starts from the panjika your family accepts and then compares the available dates with the charts of the bride and groom.',
      },
      {
        title: 'Staying, leaving or coming back',
        text: 'A question many families in Kolkata share is whether a son or daughter should take the job in another city, and whether the parents should eventually follow. A reading can look at the fourth house for home, the tenth for work and the periods each person is running. It often helps when parents and children join the same call and hear the same answer.',
      },
    ],
    faqs: [
      { q: 'My grandfather’s kosthi is from before 1948. Does the birth time need correcting?', a: 'It may. Calcutta Time was about 24 minutes ahead of IST and was used in the city until 1948. Share the year and the document so the time can be checked before the chart is read.' },
      { q: 'Why do two panjikas show different wedding dates?', a: 'They use different calculation systems, mainly the Surya Siddhanta and the Bisuddha Siddhanta, so tithi timings can differ. Tell us which one your family follows.' },
      { q: 'Can parents in Kolkata and children in another city join one call?', a: 'Yes. Everyone can join the same Google Meet or Zoom session from wherever they are.' },
      { q: 'Is the consultation available in Bengali?', a: 'Not at present. Sessions are in English, Hindi or Marathi.' },
      { q: 'Can I show my palm or kosthi on a video call?', a: 'Yes, you can share documents on a video call. It is better to send clear photos in advance so there is time to study them.' },
      { q: 'What is the consultation fee from Kolkata?', a: 'The online phone or video consultation is ₹2,500.' },
    ],
  },

  ahmedabad: {
    description: 'Online astrologer for Ahmedabad: Alka Chaturvedi, a chartered accountant and Vedic astrologer, on business muhurat, kundli matching and career.',
    guide: [
      {
        title: 'Business questions, answered by someone who knows accounts',
        text: 'Alka Chaturvedi is a chartered accountant by profession as well as a Vedic astrologer, and Ahmedabad is a city where the two often meet. Expansion, a new partner, a loan, a son or daughter joining the firm: a consultation can look at your chart and the timing in front of you while keeping the commercial facts in view. It does not replace your own CA or lawyer, and it is not investment advice.',
      },
      {
        title: 'From Chopda Pujan to Labh Pancham',
        text: 'Gujarati businesses close their books at Diwali, worship the new ones at Chopda Pujan and reopen on Labh Pancham. If those days do not fit your plans, another date can be found. Share the owner’s birth details and the kind of event, whether a shop opening, machinery, a lease or a partnership deed, and a shortlist can be prepared around it.',
      },
      {
        title: 'Kamurta and the wedding calendar',
        text: 'Weddings and major purchases usually pause during Kamurta, from about mid-December until Uttarayan. Once it ends, the calendar fills within weeks. Families with relatives flying in from abroad have even fewer dates to choose from. Matching the kundlis in autumn and shortlisting dates before Kamurta starts leaves you time to book.',
      },
    ],
    faqs: [
      { q: 'Can I ask for a muhurat for a new office or factory in Ahmedabad?', a: 'Yes. Share the owner’s or main partner’s birth details, the type of event and the dates that are possible for you.' },
      { q: 'What is Kamurta and should I avoid it?', a: 'Kamurta is the period from about mid-December to Uttarayan in mid-January. Many Gujarati families postpone weddings and new ventures until it ends.' },
      { q: 'Does Alka Chaturvedi give stock market tips?', a: 'No. Consultations do not include share tips or investment advice. They can discuss your chart and timing in general terms.' },
      { q: 'Can two business partners have their charts compared?', a: 'Yes. With the birth details and consent of both partners, a consultation can look at how the two charts work together.' },
      { q: 'Can I consult in Gujarati?', a: 'Not at present. Sessions are in Hindi, English or Marathi.' },
      { q: 'What does an online consultation from Ahmedabad cost?', a: 'A phone or video consultation is ₹2,500. A written astrology report is ₹11,000.' },
    ],
  },
};
