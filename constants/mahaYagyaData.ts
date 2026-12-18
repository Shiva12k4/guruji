import { STATE_NAMES_L, type L } from "@/lib/translations";

export type StateCode =
  | "ct"
  | "rj"
  | "mp"
  | "up"
  | "mh"
  | "jh"
  | "sk"
  | "wb"
  | "hr"
  | "gj";

export const STATE_NAMES: Record<StateCode, L> = STATE_NAMES_L as Record<StateCode, L>;

export type MahaYagyaEntry = {
  sno: number;
  year: number;
  location: string;
  locationHi: string;
  state: StateCode;
};

export const mahaYagyaData: MahaYagyaEntry[] = [
  { sno: 62, year: 2005, location: "Kapileshwar Mahadev Mandir, Korwa (C.G.)", locationHi: "कपिलेश्वर महादेव मंदिर, कोरवा (छ.ग.)", state: "ct" },
  { sno: 63, year: 2005, location: "Bharat Sanchar Nigam Colony, Lodhi Nagar, Sikar (Rajasthan)", locationHi: "भारत संचार निगम कॉलोनी, लोधी नगर, सीकर (राजस्थान)", state: "rj" },
  { sno: 64, year: 2005, location: "Maidamil Parisar, Dehat Thane ke paas, Vidisha (M.P.)", locationHi: "मैदामिल परिसर, देहात थाने के पास, विदिशा (म.प्र.)", state: "mp" },
  { sno: 65, year: 2005, location: "Stadium Rampur, Nainik, Distt. Sidhi (M.P.)", locationHi: "स्टेडियम रामपुर, नैनिक, जिला सीधी (म.प्र.)", state: "mp" },
  { sno: 66, year: 2006, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 67, year: 2006, location: "Nehru Nagar Park, Rewa (M.P.)", locationHi: "नेहरू नगर पार्क, रीवा (म.प्र.)", state: "mp" },
  { sno: 68, year: 2006, location: "Gram Masoi, Post Amitiya, Distt. Chandauli (U.P.)", locationHi: "ग्राम मसोई, पोस्ट अमिटिया, जिला चंदौली (उ.प्र.)", state: "up" },
  { sno: 69, year: 2006, location: "Chaturipur Chakiya, Chandauli (U.P.)", locationHi: "चतुरीपुर चकिया, चंदौली (उ.प्र.)", state: "up" },
  { sno: 70, year: 2006, location: "Ramleela Maidan Hindalco, Renukoot, Sonbhadra (U.P.)", locationHi: "रामलीला मैदान हिंडाल्को, रेणुकूट, सोनभद्र (उ.प्र.)", state: "up" },
  { sno: 71, year: 2006, location: "Near Maa Mahamaya Mandir, Ramanujganj, Distt. Surguja (C.G.)", locationHi: "माँ महामाया मंदिर के पास, रामानुजगंज, जिला सरगुजा (छ.ग.)", state: "ct" },
  { sno: 72, year: 2006, location: "Shri Hanuman Mandir, Hanumana, Distt. Rewa (M.P.)", locationHi: "श्री हनुमान मंदिर, हनुमना, जिला रीवा (म.प्र.)", state: "mp" },
  { sno: 73, year: 2006, location: "Near High School, Wadrafnagar, Surguja (C.G.)", locationHi: "हाई स्कूल के पास, वाड्रफनगर, सरगुजा (छ.ग.)", state: "ct" },
  { sno: 74, year: 2007, location: "Bhagwan Shri Kalbhairav Mandir, Jabalpur (M.P.)", locationHi: "भगवान श्री कालभैरव मंदिर, जबलपुर (म.प्र.)", state: "mp" },
  { sno: 75, year: 2007, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 76, year: 2007, location: "Shaa. Uc. Ma. Vidyalaya, Devtalab, Rewa (M.P.)", locationHi: "शासकीय उच्च माध्यमिक विद्यालय, देवतालाब, रीवा (म.प्र.)", state: "mp" },
  { sno: 77, year: 2007, location: "Saheb Singh Uc. Ma. Vi. Poorab-Patai, Mau, Chitrakoot (U.P.)", locationHi: "साहेब सिंह उच्च माध्यमिक विद्यालय, पूरब-पताई, माऊ, चित्रकूट (उ.प्र.)", state: "up" },
  { sno: 78, year: 2007, location: "Near Langda Mod, Bari Dala, Sonbhadra (U.P.)", locationHi: "लंगड़ा मोड़ के पास, बारी दाला, सोनभद्र (उ.प्र.)", state: "up" },
  { sno: 79, year: 2008, location: "Geeta Hall, Madhav Baug, Mumbai (Maharashtra)", locationHi: "गीता हॉल, माधव बाग, मुंबई (महाराष्ट्र)", state: "mh" },
  { sno: 80, year: 2008, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 81, year: 2008, location: "K.B. High School Maidan, Dumri (Jharkhand)", locationHi: "के.बी. हाई स्कूल मैदान, डुमरी (झारखंड)", state: "jh" },
  { sno: 82, year: 2008, location: "Dhori Staff Quarter, Berma, Bokaro (Jharkhand)", locationHi: "धोरी स्टाफ क्वार्टर, बेरमो, बोकारो (झारखंड)", state: "jh" },
  { sno: 83, year: 2008, location: "Suraj, Distt. Surguja (C.G.)", locationHi: "सूरज, जिला सरगुजा (छ.ग.)", state: "ct" },
  { sno: 84, year: 2008, location: "Old Pooja Pandal, J.P. Colony, Korba (C.G.)", locationHi: "पुराना पूजा पंडाल, जे.पी. कॉलोनी, कोरबा (छ.ग.)", state: "ct" },
  { sno: 85, year: 2008, location: "J.P. Cement, Chunar (U.P.)", locationHi: "जे.पी. सीमेंट, चुनार (उ.प्र.)", state: "up" },
  { sno: 86, year: 2009, location: "Sikkim Kalyan Ashram, Marchak Raniwul, Gangtok (Sikkim)", locationHi: "सिक्किम कल्याण आश्रम, मारचक रानीवुल, गंगटोक (सिक्किम)", state: "sk" },
  { sno: 87, year: 2009, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 88, year: 2009, location: "Ramleela Maidan Hindalco, Sonbhadra (U.P.)", locationHi: "रामलीला मैदान हिंडाल्को, सोनभद्र (उ.प्र.)", state: "up" },
  { sno: 89, year: 2009, location: "Near High School, Wadrafnagar (C.G.)", locationHi: "हाई स्कूल के पास, वाड्रफनगर (छ.ग.)", state: "ct" },
  { sno: 90, year: 2009, location: "Bansagar Colony, Rewa (M.P.)", locationHi: "बाणसागर कॉलोनी, रीवा (म.प्र.)", state: "mp" },
  { sno: 91, year: 2010, location: "Maa Chinnamastika Mandir, Rajrappa, Distt. Ramgarh (Jharkhand)", locationHi: "माँ छिन्नमस्तिका मंदिर, रजरप्पा, जिला रामगढ़ (झारखंड)", state: "jh" },
  { sno: 92, year: 2010, location: "Prayagraj (Magh Mela), Allahabad (U.P.)", locationHi: "प्रयागराज (माघ मेला), इलाहाबाद (उ.प्र.)", state: "up" },
  { sno: 93, year: 2010, location: "Shri Bhairon Baba ka Bagicha, New Colony, Haripura, Vidisha (M.P.)", locationHi: "श्री भैरों बाबा का बगीचा, न्यू कॉलोनी, हरिपुरा, विदिशा (म.प्र.)", state: "mp" },
  { sno: 94, year: 2010, location: "Central Colony, Radha Krishna Mandir, Makoli, Bokaro (Jharkhand)", locationHi: "सेंट्रल कॉलोनी, राधा कृष्ण मंदिर, मकोली, बोकारो (झारखंड)", state: "jh" },
  { sno: 95, year: 2010, location: "Near Shri Kriti Bhawan, Kaju Road, Dharajaygarh (C.G.)", locationHi: "श्री कीर्ति भवन के पास, काजू रोड, धरमजयगढ़ (छ.ग.)", state: "ct" },
  { sno: 96, year: 2010, location: "Durvasa Dham Ashram, Azamgarh (U.P.)", locationHi: "दुर्वासा धाम आश्रम, आज़मगढ़ (उ.प्र.)", state: "up" },
  { sno: 97, year: 2011, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 98, year: 2011, location: "Shri Bhairon Baba ka Bagicha, New Colony, Haripura, Vidisha (M.P.)", locationHi: "श्री भैरों बाबा का बगीचा, न्यू कॉलोनी, हरिपुरा, विदिशा (म.प्र.)", state: "mp" },
  { sno: 99, year: 2011, location: "Sector 11, M.I.G. Park, Agra (U.P.)", locationHi: "सेक्टर 11, एम.आई.जी. पार्क, आगरा (उ.प्र.)", state: "up" },
  { sno: 100, year: 2011, location: "Shri Ram Mandir Prangan, Kobra, Sonbhadra (U.P.)", locationHi: "श्री राम मंदिर प्रांगण, कोबरा, सोनभद्र (उ.प्र.)", state: "up" },
  { sno: 101, year: 2011, location: "Gayatri Yagya Shala Parisar, Ramanujganj, Distt. Surguja (C.G.)", locationHi: "गायत्री यज्ञशाला परिसर, रामानुजगंज, जिला सरगुजा (छ.ग.)", state: "ct" },
  { sno: 102, year: 2012, location: "P.W.D. Parisar, Wadrafnagar (C.G.)", locationHi: "पी.डब्ल्यू.डी. परिसर, वाड्रफनगर (छ.ग.)", state: "ct" },
  { sno: 103, year: 2012, location: "Ramleela Maidan Hindalco, Renukoot, Sonbhadra (U.P.)", locationHi: "रामलीला मैदान हिंडाल्को, रेणुकूट, सोनभद्र (उ.प्र.)", state: "up" },
  { sno: 104, year: 2012, location: "Bhakti Dham Shri Mahavir (Hanuman) Mandir, Azad Chowk, Sadar, Nagpur (Maharashtra)", locationHi: "भक्ति धाम श्री महावीर (हनुमान) मंदिर, आज़ाद चौक, सदर, नागपुर (महाराष्ट्र)", state: "mh" },
  { sno: 105, year: 2012, location: "Shri Hanuman Bhakt Mandal Bhawan, Liluah, Howrah", locationHi: "श्री हनुमान भक्त मंडल भवन, लिलुआ, हावड़ा", state: "wb" },
  { sno: 106, year: 2013, location: "Shri Ram Maruti Dham Ashram, Sagar (M.P.)", locationHi: "श्री राम मारुति धाम आश्रम, सागर (म.प्र.)", state: "mp" },
  { sno: 107, year: 2013, location: "Ramleela Maidan Hindalco, Renukoot (U.P.)", locationHi: "रामलीला मैदान हिंडाल्को, रेणुकूट (उ.प्र.)", state: "up" },
  { sno: 108, year: 2013, location: "Shri Kanchi Koti Kama Shiv Panchayat Mandir, Nandok Sirmala (Jalipul), Sikkim", locationHi: "श्री कांची कोटि काम शिव पंचायत मंदिर, नंदोक सिरमला (जलीपुल), सिक्किम", state: "sk" },
  { sno: 109, year: 2013, location: "Pratap Vihar Sector No. 11, Ghaziabad (U.P.)", locationHi: "प्रताप विहार सेक्टर नं. 11, गाज़ियाबाद (उ.प्र.)", state: "up" },
  { sno: 110, year: 2013, location: "Doodhnath Chungi, Doodheshwar Nath Mandir, Vindhyachal, Mirzapur", locationHi: "दूधनाथ चुंगी, दूधेश्वर नाथ मंदिर, विंध्याचल, मिर्ज़ापुर", state: "up" },
  { sno: 111, year: 2015, location: "Robertsganj, Sonbhadra", locationHi: "रॉबर्ट्सगंज, सोनभद्र", state: "up" },
  { sno: 112, year: 2015, location: "Bermo Fusera, Distt. Bokaro", locationHi: "बेरमो फुसेरा, जिला बोकारो (झारखंड)", state: "jh" },
  { sno: 113, year: 2015, location: "Anpara, Sonbhadra (U.P.)", locationHi: "अनपरा, सोनभद्र (उ.प्र.)", state: "up" },
  { sno: 114, year: 2016, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 115, year: 2016, location: "Simhasth Kumbh Mela, Ujjain (M.P.)", locationHi: "सिंहस्थ कुंभ मेला, उज्जैन (म.प्र.)", state: "mp" },
  { sno: 116, year: 2016, location: "Ram Janki Mandir, Korba (C.G.)", locationHi: "राम जानकी मंदिर, कोरबा (छ.ग.)", state: "ct" },
  { sno: 117, year: 2017, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 118, year: 2018, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 119, year: 2018, location: "Jhamal Ganj (Uttar Pradesh)", locationHi: "झमालगंज (उत्तर प्रदेश)", state: "up" },
  { sno: 120, year: 2018, location: "Bhimani Ram Kunj, Hisar (Haryana)", locationHi: "भिमानी राम कुंज, हिसार (हरियाणा)", state: "hr" },
  { sno: 121, year: 2018, location: "Panchkula (Haryana), Shri Ram Kunj Satsang Dham, Bhiwani", locationHi: "पंचकूला (हरियाणा), श्री राम कुंज सत्संग धाम, भिवानी", state: "hr" },
  { sno: 122, year: 2018, location: "Madiyahun, Jaunpur (U.P.)", locationHi: "मड़ियाहूँ, जौनपुर (उ.प्र.)", state: "up" },
  { sno: 123, year: 2018, location: "Sikkim", locationHi: "सिक्किम", state: "sk" },
  { sno: 124, year: 2018, location: "Shri Ram Maruti Dham Ashram, Varanasi (U.P.)", locationHi: "श्री राम मारुति धाम आश्रम, वाराणसी (उ.प्र.)", state: "up" },
  { sno: 125, year: 2019, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 126, year: 2019, location: "Agrawal Dharamshala, Alwar (Rajasthan)", locationHi: "अग्रवाल धर्मशाला, अलवर (राजस्थान)", state: "rj" },
  { sno: 127, year: 2019, location: "Sikkim", locationHi: "सिक्किम", state: "sk" },
  { sno: 128, year: 2019, location: "Wadrafnagar (C.G.)", locationHi: "वाड्रफनगर (छ.ग.)", state: "ct" },
  { sno: 129, year: 2019, location: "Raipur (C.G.)", locationHi: "रायपुर (छ.ग.)", state: "ct" },
  { sno: 130, year: 2020, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 131, year: 2020, location: "Ghaziabad (U.P.)", locationHi: "गाज़ियाबाद (उ.प्र.)", state: "up" },
  { sno: 132, year: 2021, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 133, year: 2021, location: "Gram Lauhar, Distt. Panna (M.P.)", locationHi: "ग्राम लौहर, जिला पन्ना (म.प्र.)", state: "mp" },
  { sno: 134, year: 2021, location: "Wadrafnagar (C.G.)", locationHi: "वाड्रफनगर (छ.ग.)", state: "ct" },
  { sno: 135, year: 2021, location: "Bhonna, Distt. Prayagraj (U.P.)", locationHi: "भोन्ना, जिला प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 136, year: 2022, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 137, year: 2022, location: "Ghaziabad (U.P.)", locationHi: "गाज़ियाबाद (उ.प्र.)", state: "up" },
  { sno: 138, year: 2022, location: "Dala, Sonbhadra (U.P.)", locationHi: "दाला, सोनभद्र (उ.प्र.)", state: "up" },
  { sno: 139, year: 2022, location: "Jabalpur (M.P.)", locationHi: "जबलपुर (म.प्र.)", state: "mp" },
  { sno: 140, year: 2023, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 141, year: 2023, location: "Ghaziabad (U.P.)", locationHi: "गाज़ियाबाद (उ.प्र.)", state: "up" },
  { sno: 142, year: 2023, location: "Laxmi Narayan Mandir, Panchkula (Chandigarh)", locationHi: "लक्ष्मी नारायण मंदिर, पंचकूला (चंडीगढ़)", state: "hr" },
  { sno: 143, year: 2023, location: "Sankat Mochan Bala Ji Dham, Panchkula", locationHi: "संकट मोचन बालाजी धाम, पंचकूला", state: "hr" },
  { sno: 144, year: 2024, location: "Magh Mela, Prayagraj (U.P.)", locationHi: "माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 145, year: 2024, location: "Bermo Dhori, Bokaro (Jharkhand)", locationHi: "बेरमो धोरी, बोकारो (झारखंड)", state: "jh" },
  { sno: 146, year: 2024, location: "Pratap Vihar Colony, Ghaziabad (U.P.)", locationHi: "प्रताप विहार कॉलोनी, गाज़ियाबाद (उ.प्र.)", state: "up" },
  { sno: 147, year: 2025, location: "Mahakumbh Mela, Prayagraj (U.P.)", locationHi: "महाकुंभ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 148, year: 2025, location: "Vapi, Gujarat", locationHi: "वापी, गुजरात", state: "gj" },
  { sno: 149, year: 2025, location: "Paat Baba, Jabalpur (M.P.)", locationHi: "पाट बाबा, जबलपुर (म.प्र.)", state: "mp" },
  { sno: 150, year: 2026, location: "Maha Magh Mela, Prayagraj (U.P.)", locationHi: "महा माघ मेला, प्रयागराज (उ.प्र.)", state: "up" },
  { sno: 151, year: 2026, location: "Shri Ram Bhawan, Ukhri Road, Baldev Bagh, Jabalpur", locationHi: "श्री राम भवन, उखरी रोड, बलदेव बाग, जबलपुर", state: "mp" },
];
