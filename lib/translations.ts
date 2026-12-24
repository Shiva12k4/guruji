// All site text, in English and Hindi. Edit wording here: every page reads from this file.
// Placeholders: {n} and {year} are replaced in the component that uses the string.

export type Lang = "en" | "hi";
export type L = { en: string; hi: string };

const SWAMI: L = {
  en: "Swami Jagdish Das Ji Maharaj",
  hi: "स्वामी जगदीश दास जी महाराज",
};
const SWAMI_SHORT: L = { en: "Swami Jagdish Das Ji", hi: "स्वामी जगदीश दास जी" };
const DHAM: L = { en: "Shri Ram Maruti Dham", hi: "श्री राम मारुति धाम" };

export const dict = {
  // ---- brand ----
  "brand.name": DHAM,
  "brand.trust": { en: "Shri Ram Maruti Dham Trust", hi: "श्री राम मारुति धाम ट्रस्ट" },
  "brand.logoAlt": {
    en: "Shri Ram Maruti Dham Trust logo",
    hi: "श्री राम मारुति धाम ट्रस्ट का लोगो",
  },
  "brand.swami": SWAMI,
  "brand.swamiShort": SWAMI_SHORT,

  // ---- navbar ----
  "nav.home": { en: "Home", hi: "होम" },
  "nav.about": { en: "About Us", hi: "हमारे बारे में" },
  "nav.mahaYagya": { en: "Maha Yagya", hi: "महायज्ञ" },
  "nav.videos": { en: "Videos", hi: "वीडियो" },
  "nav.donate": { en: "Donate Now", hi: "दान करें" },
  "nav.menu": { en: "Toggle menu", hi: "मेन्यू खोलें" },
  "nav.closeMenu": { en: "Close menu", hi: "मेन्यू बंद करें" },
  "nav.language": { en: "Language", hi: "भाषा" },

  // ---- hero ----
  "hero.title": { en: "Jai Shri Ram, Jai Hanuman", hi: "जय श्री राम, जय हनुमान" },
  "hero.hanumanAlt": { en: "Lord Hanuman", hi: "श्री हनुमान जी" },
  "hero.sub": {
    en: "Welcome to the path of blessings, satsang and seva",
    hi: "आशीर्वाद, सत्संग और सेवा के पथ पर आपका स्वागत है",
  },

  // ---- saints (home + about) ----
  "saints.heading": { en: "Saint Profiles", hi: "संत परिचय" },
  "saints.sub": {
    en: "A glimpse into the lives of our revered saints",
    hi: "हमारे पूज्य संतों का जीवन परिचय",
  },
  "saints.eyebrow": { en: "— Saint Profile", hi: "— संत परिचय" },
  "saints.discover": { en: "Discover More", hi: "और जानें" },
  "saints.guruHeading": { en: "Guru Profile", hi: "गुरु परिचय" },
  "saints.quote1": {
    en: "A saint's body may pass, but their energy remains forever.",
    hi: "संत का शरीर भले चला जाता है, पर उनकी ऊर्जा सदा बनी रहती है।",
  },
  "saints.quote1By": { en: "— Words of the Saints", hi: "— संत वचन" },
  "saints.quote2": {
    en: "Only through the Guru's grace does life find true peace and direction.",
    hi: "गुरु की कृपा से ही जीवन में सच्ची शांति और दिशा मिलती है।",
  },

  "devraha.name": { en: "Yogiraj Shri Devraha Baba", hi: "योगिराज श्री देवरहा बाबा" },
  "devraha.p1": {
    en: "Yogiraj Shri Devraha Baba was a great Siddha Yogi saint of India, renowned as the \"ageless Yogi.\"",
    hi: "योगिराज श्री देवरहा बाबा भारत के एक महान सिद्ध योगी संत थे, जिन्हें \"अजर योगी\" के रूप में जाना जाता है।",
  },
  "devraha.p2": {
    en: "He spent his early years on a machan by the Sarayu river in Deoria, Uttar Pradesh, and later lived atop a machan by the Yamuna in Vrindavan, dedicated to his spiritual practice.",
    hi: "उन्होंने अपने प्रारंभिक वर्ष उत्तर प्रदेश के देवरिया में सरयू नदी के किनारे एक मचान पर बिताए, और बाद में वृंदावन में यमुना के किनारे मचान पर रहकर साधना में लीन रहे।",
  },
  "devraha.p3": {
    en: "He left his mortal body on 19th June 1990 in Vrindavan. His Samadhi Sthal in Vrindavan remains a revered site for devotees to this day.",
    hi: "19 जून 1990 को वृंदावन में उन्होंने अपना नश्वर शरीर त्याग दिया। वृंदावन में उनका समाधि स्थल आज भी श्रद्धालुओं के लिए पूजनीय स्थल है।",
  },
  "devraha.alt": { en: "Yogiraj Shri Devraha Baba", hi: "योगिराज श्री देवरहा बाबा" },

  "swami.a": {
    en: "Swami Jagdish Das Ji Maharaj has dedicated his life to Hanuman bhakti, satsang and service to society. Through years of sadhna and experience, he has guided thousands of devotees on the path of dharma. His life is a living example of sacrifice, compassion and devotion.",
    hi: "स्वामी जगदीश दास जी महाराज ने अपना जीवन हनुमान भक्ति, सत्संग और समाज सेवा को समर्पित किया है। वर्षों की साधना और अनुभव के माध्यम से उन्होंने हज़ारों श्रद्धालुओं को धर्म के पथ पर अग्रसर किया है। उनका जीवन त्याग, करुणा और भक्ति का जीता-जागता उदाहरण है।",
  },
  "swami.b": {
    en: "Even today, through satsang, discourses and yatras across the country and abroad, he carries the blessings of Hanuman Ji to people.",
    hi: "आज भी वे देश-विदेश में सत्संग, प्रवचन और यात्रा के माध्यम से लोगों तक हनुमान जी का आशीर्वाद पहुँचाते हैं।",
  },
  "swami.c": {
    en: "From 2005 to 2026 he took the resolve of 151 Shri Maruti Maha Yagyas across different states of India, a unique example of devotion and service.",
    hi: "2005 से 2026 तक उन्होंने देश के विभिन्न राज्यों में 151 श्री मारुति महायज्ञों का संकल्प लिया, जो भक्ति और सेवा की एक अनोखी मिसाल है।",
  },

  // ---- video slider / gallery page ----
  "media.eyebrow": { en: "Media", hi: "मीडिया" },
  "videos.heading": { en: "Satsang Videos", hi: "सत्संग वीडियो" },
  "videos.sub": {
    en: "Discourses, bhajans and glimpses of the yatra — a selection of videos from the satsang of Swami Jagdish Das Ji.",
    hi: "प्रवचन, भजन और यात्रा की झलकियाँ — स्वामी जगदीश दास जी के सत्संग के चुनिंदा वीडियो।",
  },
  "videos.viewAll": { en: "View All Videos", hi: "सभी वीडियो देखें" },
  "videos.pageSub": {
    en: "All videos of discourses, aarti, yatra and festivals in one place.",
    hi: "प्रवचन, आरती, यात्रा और उत्सव के सभी वीडियो एक जगह।",
  },
  "videos.prev": { en: "Previous video", hi: "पिछला वीडियो" },
  "videos.next": { en: "Next video", hi: "अगला वीडियो" },
  "videos.close": { en: "Close video", hi: "वीडियो बंद करें" },
  "videos.goTo": { en: "Go to slide {n}", hi: "स्लाइड {n} पर जाएँ" },
  "videos.play": { en: "Play: {title}", hi: "चलाएँ: {title}" },

  // ---- events ----
  "nav.events": { en: "Events", hi: "कार्यक्रम" },
  "ev.eyebrow": { en: "Upcoming Events", hi: "आगामी कार्यक्रम" },
  "ev.title": { en: "Prayagraj Magh Mela 2027", hi: "प्रयागराज माघ मेला 2027" },
  "ev.sub": {
    en: "Shri Ram Maruti Dham Camp · 15 January to 20 February 2027",
    hi: "श्री राम मारुति धाम कैंप · 15 जनवरी से 20 फरवरी 2027 तक",
  },
  "ev.invite": {
    en: "You are warmly invited to the Prayagraj Magh Mela. Come, take part in the satsang and receive the blessings of Swami Jagdish Das Ji Maharaj.",
    hi: "प्रयागराज माघ मेला में आप सादर आमंत्रित हैं। पधारिए, सत्संग में भाग लीजिए और स्वामी जगदीश दास जी महाराज का आशीर्वाद पाइए।",
  },
  "ev.datesLabel": { en: "Mela dates", hi: "मेला तिथियाँ" },
  "ev.datesValue": { en: "15 Jan – 20 Feb 2027", hi: "15 जनवरी – 20 फरवरी 2027" },
  "ev.campLabel": { en: "Camp address", hi: "कैंप का पता" },
  "ev.campValue": {
    en: "Triveni Lower Sangam Marg Chauraha, Khak Chauk, Sector No. 4, Prayagraj",
    hi: "त्रिवेणी लोअर संगम मार्ग चौराहा, खाक चौक, सेक्टर नं. 4, प्रयागराज",
  },
  "ev.callLabel": { en: "Call us", hi: "संपर्क करें" },
  "ev.snanTitle": { en: "Major Snan Dates", hi: "प्रमुख स्नान एवं तिथियाँ" },
  "ev.yagyaTitle": { en: "Shri Mahalakshmi Mahayagya and Bhandara", hi: "श्री महालक्ष्मी महायज्ञ एवं भंडारा" },
  "ev.yagyaText": {
    en: "Become a partner in the Mahayagya and bhandara and receive the merit of the yagya. Support through the UPI QR or bank details on the donate page.",
    hi: "महायज्ञ एवं भंडारे के आयोजन में सहयोगी बनकर यज्ञ का पुण्य लाभ अवश्य लें। दान पृष्ठ पर दिए UPI QR या बैंक विवरण से सहयोग करें।",
  },
  "ev.posterTitle": { en: "Magh Mela 2027 Invitation", hi: "माघ मेला 2027 आमंत्रण" },
  "ev.posterAlt": {
    en: "Prayagraj Magh Mela 2027 invitation poster of Shri Ram Maruti Dham Camp",
    hi: "श्री राम मारुति धाम कैंप, प्रयागराज माघ मेला 2027 का आमंत्रण पोस्टर",
  },
  "ev.posterOpen": { en: "Open poster", hi: "पोस्टर खोलें" },
  "ev.posterDownload": { en: "Download", hi: "डाउनलोड करें" },
  "events.eyebrow": { en: "Calendar", hi: "कैलेंडर" },
  "events.heading": { en: "Upcoming Events", hi: "आगामी कार्यक्रम" },
  "events.sub": {
    en: "Upcoming satsang, yatra and puja programmes — mark the date for your city.",
    hi: "आने वाले सत्संग, यात्रा और पूजा कार्यक्रम — अपने शहर की तारीख याद रखिए।",
  },
  "events.viewAll": { en: "View Full Calendar", hi: "पूरा कैलेंडर देखें" },
  "events.prev": { en: "Previous event", hi: "पिछला कार्यक्रम" },
  "events.next": { en: "Next event", hi: "अगला कार्यक्रम" },
  "events.goTo": { en: "Go to event {n}", hi: "कार्यक्रम {n} पर जाएँ" },
  "events.nextBadge": { en: "Next Event", hi: "अगला कार्यक्रम" },

  // ---- gallery ----
  "gallery.heading": { en: "Gallery", hi: "गैलरी" },
  "gallery.sub": {
    en: "Glimpses of satsang and yatra",
    hi: "सत्संग और यात्रा की झलकियाँ",
  },
  "gallery.viewAll": { en: "View Full Gallery", hi: "पूरी गैलरी देखें" },
  "gallery.photoAlt": { en: "Gallery photo {n}", hi: "गैलरी फ़ोटो {n}" },

  // ---- guru purnima ----
  "gp.heading": { en: "Guru Purnima Mahotsav 2025", hi: "गुरु पूर्णिमा महोत्सव 2025" },
  "gp.sub": {
    en: "10 July 2025 · Shri Ram Maruti Dham Ashram, Upasana Nagar, Kashi",
    hi: "10 जुलाई 2025 · श्री राम मारुति धाम आश्रम, उपासना नगर, काशी",
  },
  "lightbox.close": { en: "Close", hi: "बंद करें" },
  "lightbox.prev": { en: "Previous", hi: "पिछला" },
  "lightbox.next": { en: "Next", hi: "अगला" },
  "lightbox.openPhoto": { en: "Open photo: {title}", hi: "फ़ोटो खोलें: {title}" },
  "lightbox.open": { en: "Open: {title}", hi: "खोलें: {title}" },

  // ---- testimonials ----
  "tm.eyebrow": { en: "Experiences", hi: "अनुभव" },
  "tm.heading": { en: "Devotees' Experiences", hi: "भक्तों के अनुभव" },
  "tm.sub": {
    en: "A few experiences connected with the satsang and blessings of Swami Jagdish Das Ji, in their own words",
    hi: "स्वामी जगदीश दास जी के सत्संग और आशीर्वाद से जुड़े कुछ अनुभव, उन्हीं के शब्दों में",
  },
  "tm.prev": { en: "Previous testimonials", hi: "पिछले अनुभव" },
  "tm.next": { en: "Next testimonials", hi: "अगले अनुभव" },
  "tm.goTo": { en: "Go to testimonials page {n}", hi: "अनुभव पृष्ठ {n} पर जाएँ" },

  // ---- donation ----
  "donate.title": { en: "Support Our Seva", hi: "सेवा में सहयोग दें" },
  "donate.sub": {
    en: "Your donation helps carry forward Hanuman bhakti, satsang and seva work.",
    hi: "आपका दान हनुमान भक्ति, सत्संग और सेवा कार्यों को आगे बढ़ाने में मदद करता है।",
  },
  "donate.button": { en: "Donate Now", hi: "दान करें" },
  "donate.badge80g": { en: "80G Approved", hi: "80G स्वीकृत" },
  "donate.eyebrow": { en: "Donate", hi: "दान" },
  "donate.howTo": { en: "How to donate", hi: "दान कैसे करें" },
  "donate.step1": {
    en: "Donate as you wish by scanning the UPI QR, or by transferring to the bank account shown here.",
    hi: "UPI QR स्कैन करके, या यहाँ दिए गए बैंक खाते में, अपनी श्रद्धा अनुसार दान भेजें।",
  },
  "donate.step2": {
    en: "Send us your name and the transaction details.",
    hi: "अपना नाम और ट्रांज़ैक्शन विवरण हमें भेजें।",
  },
  "donate.step3": {
    en: "You will be given an 80G receipt.",
    hi: "आपको 80G रसीद दी जाएगी।",
  },
  "donate.copy": { en: "Copy", hi: "कॉपी" },
  "donate.copied": { en: "Copied", hi: "कॉपी हुआ" },
  "donate.methodEyebrow": { en: "Choose how to give", hi: "दान का माध्यम चुनें" },
  "donate.s1t": { en: "Donate", hi: "दान करें" },
  "donate.s2t": { en: "Share details", hi: "विवरण भेजें" },
  "donate.s3t": { en: "Get your receipt", hi: "रसीद पाएँ" },
  "donate.help": {
    en: "Questions about your donation or receipt? Call us.",
    hi: "दान या रसीद के बारे में जानकारी के लिए हमें कॉल करें।",
  },
  "upi.apps": { en: "Works with any UPI app", hi: "किसी भी UPI ऐप से चलता है" },
  "upi.title": { en: "Scan & Donate (UPI)", hi: "स्कैन करके दान करें (UPI)" },
  "upi.sub": {
    en: "Scan this QR with any UPI app (Google Pay, PhonePe, Paytm, BHIM).",
    hi: "किसी भी UPI ऐप (गूगल पे, फ़ोनपे, पेटीएम, भीम) से यह QR स्कैन करें।",
  },
  "upi.qrAlt": { en: "UPI QR code for donations", hi: "दान के लिए UPI QR कोड" },
  "upi.id": { en: "UPI ID", hi: "UPI आईडी" },
  "upi.payee": { en: "Payee name", hi: "प्राप्तकर्ता का नाम" },
  "upi.payButton": { en: "Pay with a UPI app", hi: "UPI ऐप से दान करें" },
  "bank.title": { en: "Bank Details", hi: "बैंक विवरण" },
  "bank.accountName": { en: "Account Name", hi: "खाता नाम" },
  "bank.bank": { en: "Bank", hi: "बैंक" },
  "bank.bankName": { en: "State Bank of India", hi: "भारतीय स्टेट बैंक" },
  "bank.accountNo": { en: "Account No.", hi: "खाता संख्या" },
  "bank.ifsc": { en: "IFSC Code", hi: "आईएफ़एससी कोड" },
  "bank.copy": { en: "Copy {label}", hi: "{label} कॉपी करें" },
  "bank.urn": { en: "80G URN: {urn}", hi: "80G यूआरएन: {urn}" },

  // ---- stats ----
  "stats.yagya": { en: "Maha Yagya", hi: "महायज्ञ" },
  "stats.years": { en: "Years (2005–2026)", hi: "वर्ष (2005–2026)" },
  "stats.states": { en: "States", hi: "राज्य" },

  // ---- ashram showcase ----
  "ashram.eyebrow": { en: "Visit Us", hi: "पधारिए" },
  "ashram.heading": { en: "Our Ashram", hi: "हमारा आश्रम" },
  "ashram.text": {
    en: "Shri Ram Maruti Dham, the ashram of Swami Jagdish Das Ji Maharaj, is located in Varanasi, where satsang, yagya and seva programmes are held every year. You are welcome to this sacred place.",
    hi: "श्री राम मारुति धाम, स्वामी जगदीश दास जी महाराज का आश्रम वाराणसी में स्थित है, जहाँ हर वर्ष सत्संग, यज्ञ और सेवा कार्यक्रम होते हैं। इस पावन स्थल पर आपका स्वागत है।",
  },
  "ashram.alt": {
    en: "Shri Ram Maruti Dham Ashram, Varanasi",
    hi: "श्री राम मारुति धाम आश्रम, वाराणसी",
  },
  "addr.line1": {
    en: "Upasana Nagar, G.T. Road (Bypass),",
    hi: "उपासना नगर, जी.टी. रोड (बाईपास),",
  },
  "addr.line2": {
    en: "Varanasi, Uttar Pradesh - 221106",
    hi: "वाराणसी, उत्तर प्रदेश - 221106",
  },
  "addr.full1": {
    en: "Shri Ram Maruti Dham, Upasana Nagar,",
    hi: "श्री राम मारुति धाम, उपासना नगर,",
  },
  "addr.full2": {
    en: "G.T. Road (Bypass), Varanasi, U.P. - 221106",
    hi: "जी.टी. रोड (बाईपास), वाराणसी, उ.प्र. - 221106",
  },

  // ---- contact ----
  "contact.eyebrow": { en: "Contact", hi: "संपर्क" },
  "contact.heading": { en: "Get in Touch", hi: "हमसे जुड़ें" },
  "contact.sub": {
    en: "For any information, seva or suggestion, contact us — we will get back to you soon.",
    hi: "किसी भी जानकारी, सेवा या सुझाव के लिए हमसे संपर्क करें — हम जल्द ही आपसे बात करेंगे।",
  },
  "contact.infoTitle": { en: "Contact Information", hi: "संपर्क जानकारी" },
  "contact.infoText": {
    en: "For questions about the ashram, to support our seva, or for satsang information, reach us through the details below.",
    hi: "आश्रम से जुड़े प्रश्न, सेवा में सहयोग, या सत्संग की जानकारी के लिए नीचे दिए गए माध्यम से संपर्क करें।",
  },
  "contact.thanks": { en: "Thank you!", hi: "धन्यवाद!" },
  "contact.thanksText": {
    en: "We have received your message and will contact you soon.",
    hi: "आपका संदेश मिल गया है, हम जल्द ही आपसे संपर्क करेंगे।",
  },
  "contact.name": { en: "Full Name", hi: "पूरा नाम" },
  "contact.namePh": { en: "Your name", hi: "आपका नाम" },
  "contact.email": { en: "Email", hi: "ईमेल" },
  "contact.phone": { en: "Phone", hi: "फ़ोन" },
  "contact.subject": { en: "Subject", hi: "विषय" },
  "contact.subjectPh": { en: "Satsang, Seva, Yatra...", hi: "सत्संग, सेवा, यात्रा..." },
  "contact.message": { en: "Message", hi: "संदेश" },
  "contact.messagePh": { en: "Write your message here...", hi: "अपना संदेश यहाँ लिखें..." },
  "contact.send": { en: "Send Message", hi: "संदेश भेजें" },
  "contact.sending": { en: "Sending...", hi: "भेजा जा रहा है..." },
  "contact.errInvalid": {
    en: "Name, a valid email and a message are required.",
    hi: "नाम, सही ईमेल और संदेश ज़रूरी हैं।",
  },
  "contact.errRate": {
    en: "Too many requests. Please try again after some time.",
    hi: "बहुत अधिक अनुरोध। कृपया कुछ देर बाद पुनः प्रयास करें।",
  },
  "contact.errServer": {
    en: "Could not save your message. Please try again.",
    hi: "संदेश सहेजा नहीं जा सका। कृपया पुनः प्रयास करें।",
  },

  // ---- footer ----
  "footer.tagline": {
    en: "Peace and blessings in life through Hanuman bhakti, satsang and seva.",
    hi: "हनुमान भक्ति, सत्संग और सेवा के माध्यम से जीवन में शांति और आशीर्वाद।",
  },
  "footer.quickLinks": { en: "Quick Links", hi: "त्वरित लिंक" },
  "footer.gallery": { en: "Gallery", hi: "गैलरी" },
  "footer.connect": { en: "Connect", hi: "संपर्क" },
  "footer.copyright": {
    en: "© {year} Shri Ram Maruti Dham Trust. All rights reserved.",
    hi: "© {year} श्री राम मारुति धाम ट्रस्ट। सर्वाधिकार सुरक्षित।",
  },

  // ---- maha yagya ----
  "mahayagya.eyebrow": { en: "Swami Jagdish Das Ji's Resolve", hi: "स्वामी जगदीश दास जी का संकल्प" },
  "mahayagya.title": { en: "Shri Maruti Mahayagya", hi: "श्री मारुति महायज्ञ" },
  "mahayagya.sub": {
    en: "The divine journey of 151 Maha Yagyas undertaken by Swami Jagdish Das Ji across the states of India, from 2005 to 2026.",
    hi: "2005 से 2026 तक, स्वामी जगदीश दास जी द्वारा देश के विभिन्न राज्यों में संकल्पित 151 महायज्ञों की दिव्य यात्रा।",
  },
  "mahayagya.heroAlt": {
    en: "Swami Jagdish Das Ji Maharaj conducting Shri Maruti Mahayagya",
    hi: "स्वामी जगदीश दास जी महाराज श्री मारुति महायज्ञ संपन्न करते हुए",
  },
  "wall.heading": { en: "Yagya Yatra — From 2005 to Today", hi: "यज्ञ यात्रा — 2005 से अब तक" },
  "wall.sub": {
    en: "Browse by year — the complete journey of Swami Jagdish Das Ji's resolve",
    hi: "वर्ष के अनुसार देखिए, स्वामी जगदीश दास जी के संकल्प की पूरी यात्रा",
  },
  "wall.filter": { en: "Filter by State", hi: "राज्य के अनुसार छाँटें" },
  "wall.allStates": { en: "All States", hi: "सभी राज्य" },
  "wall.all": { en: "All", hi: "सभी" },
  "map.all": { en: "All India", hi: "पूरा भारत" },
  "map.count": { en: "{n} Yagya", hi: "{n} यज्ञ" },
  "map.showAll": { en: "Show all states", hi: "सभी राज्य दिखाएँ" },
  "map.aria": {
    en: "India map, click a highlighted state to filter",
    hi: "भारत का नक्शा, छाँटने के लिए किसी चिह्नित राज्य पर क्लिक करें",
  },
  "press.heading": { en: "In the News", hi: "समाचारों में" },
  "press.sub": {
    en: "Glimpses of Shri Maruti Mahayagya in the newspapers",
    hi: "अख़बारों में श्री मारुति महायज्ञ की झलक",
  },

  // ---- about page ----
  "about.eyebrow": { en: "About Us", hi: "हमारे बारे में" },
  "about.heroSub": {
    en: "The sacred abode of Hanuman bhakti, satsang and seva, Upasana Nagar, Varanasi.",
    hi: "हनुमान भक्ति, सत्संग और सेवा का पावन धाम, उपासना नगर, वाराणसी।",
  },
  "about.parampara": { en: "— Tradition of Saints", hi: "— संत परंपरा" },
  "about.workEyebrow": { en: "Our Work", hi: "हमारे कार्य" },
  "about.workHeading": { en: "From Devotion to Service", hi: "भक्ति से सेवा तक" },
  "about.w1.title": { en: "Shri Maruti Maha Yagya", hi: "श्री मारुति महायज्ञ" },
  "about.w1.text": {
    en: "A resolve of 151 Maha Yagyas across the states of India from 2005 to 2026, which thousands of devotees joined.",
    hi: "2005 से 2026 तक देश के विभिन्न राज्यों में 151 महायज्ञों का संकल्प, जिससे हज़ारों श्रद्धालु जुड़े।",
  },
  "about.w1.cta": { en: "See the yatra", hi: "यात्रा देखें" },
  "about.w2.title": { en: "Satsang and Discourses", hi: "सत्संग और प्रवचन" },
  "about.w2.text": {
    en: "Through Hanuman bhakti, satsang and discourses, a message of peace and direction in life.",
    hi: "हनुमान भक्ति, सत्संग और प्रवचन के माध्यम से जीवन में शांति और दिशा का संदेश।",
  },
  "about.w2.cta": { en: "Watch videos", hi: "वीडियो देखें" },
  "about.w3.title": { en: "Service Activities", hi: "सेवा कार्य" },
  "about.w3.text": {
    en: "Meals for children, prasad distribution and feeding birds: work that brings the ashram's spirit of service to life.",
    hi: "बाल भोजन, प्रसाद वितरण और पक्षी सेवा जैसे कार्य, जो आश्रम की सेवा भावना को धरातल पर उतारते हैं।",
  },
  "about.w3.cta": { en: "A glimpse of seva", hi: "सेवा की झलक" },
  "about.w4.title": { en: "Festivals and Yatras", hi: "उत्सव और यात्रा" },
  "about.w4.text": {
    en: "Guru Purnima Mahotsav, Magh Mela and yatras: a chance for all devotees to be in the presence of the saint.",
    hi: "गुरु पूर्णिमा महोत्सव, माघ मेला और यात्राओं में संत सान्निध्य का अवसर सभी भक्तों के लिए।",
  },
  "about.w4.cta": { en: "See the mahotsav", hi: "महोत्सव देखें" },
  "about.photo1": { en: "Maha Yagya havan", hi: "महायज्ञ हवन" },
  "about.photo2": { en: "Yatra", hi: "यात्रा" },
  "about.photo3": { en: "Hanuman Mandir", hi: "हनुमान मंदिर" },
  "about.photo4": { en: "Durga Devi", hi: "दुर्गा देवी" },
  "about.visit": { en: "Visit the Ashram", hi: "आश्रम पधारिए" },
} satisfies Record<string, L>;

export type Key = keyof typeof dict;

// State names for the Maha Yagya map and filter
export const STATE_NAMES_L: Record<string, L> = {
  ct: { en: "Chhattisgarh", hi: "छत्तीसगढ़" },
  rj: { en: "Rajasthan", hi: "राजस्थान" },
  mp: { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
  up: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
  mh: { en: "Maharashtra", hi: "महाराष्ट्र" },
  jh: { en: "Jharkhand", hi: "झारखंड" },
  sk: { en: "Sikkim", hi: "सिक्किम" },
  wb: { en: "West Bengal", hi: "पश्चिम बंगाल" },
  hr: { en: "Haryana", hi: "हरियाणा" },
  gj: { en: "Gujarat", hi: "गुजरात" },
};
