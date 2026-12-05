import { MultiScriptText } from "../contexts/LanguageContext";

export interface PressClipping {
  id: string;
  publication: string;
  languageLabel: "Urdu" | "Hindi";
  date: string;
  image: string;
  featuredInstagram?: boolean;
  headline: MultiScriptText;
  summary: MultiScriptText;
}

export const pressData: PressClipping[] = [
  {
    id: "press-inquilab",
    publication: "The Inquilab",
    languageLabel: "Urdu",
    date: "05.12.2026",
    image: "/images/press-inquilab.jpg",
    headline: {
      en: "Urs of Qutb-e-Alam Hazrat Shaykh Abdul Quddus Gangohi (R.A.) Observed at Khanqah Huzoor Shaykh-ul-Alam, Rudauli Shareef",
      roman: "Khanqah Huzoor Shaykh-ul-Alam Rudauli Shareef mein Qutb-e-Alam Shaykh Abdul Quddus Gangohi (R.A.) ka Urs",
      hi: "ख़ानक़ाह हुज़ूर शैख़-उल-आलम रुदौली शरीफ़ में क़ुत्ब-ए-आलम शैख़ अब्दुल क़ुद्दूस गंगोही (र.अ.) का उर्स",
      ur: "خانقاہ حضور شیخ العالم ردولی شریف میں قطبِ عالم حضرت شیخ عبدالقدوس گنگوہیؒ کا عرس عقیدت و احترام سے منایا گیا",
    },
    summary: {
      en: "Detailed Urdu press report covering the Urs commemoration, scholarly tributes, and spiritual gatherings held at Rudauli Shareef.",
      roman: "Rudauli Shareef mein mun'aqid Urs-e-Qutb-e-Alam aur ilmi wa rohani mahfilon ki tafseeli khabar.",
      hi: "रुदौली शरीफ़ में आयोजित उर्स-ए-क़ुत्ब-ए-आलम और इल्मी व रूहानी महफ़िलों की विस्तृत रिपोर्ट।",
      ur: "ردولی شریف میں منعقدہ عرسِ قطبِ عالم اور علمی و روحانی محافل کی تفصیلی اشاعت۔",
    },
  },
  {
    id: "press-ujala-patrika",
    publication: "Ujala Patrika",
    languageLabel: "Hindi",
    date: "05.12.2026",
    image: "/images/press-ujala-patrika.jpg",
    featuredInstagram: true,
    headline: {
      en: "Rudauli Shareef Urs Coverage & Official @faizaneshaykhulalam Instagram Feature",
      roman: "Ujala Patrika mein Rudauli Shareef Urs aur @faizaneshaykhulalam ki khabar shaya",
      hi: "उजाला पत्रिका में रुदौली शरीफ़ उर्स व आधिकारिक इंस्टाग्राम हैंडल @faizaneshaykhulalam का उल्लेख",
      ur: "اجالا پتریکا میں ردولی شریف کے عرس اور آفیشل انسٹاگرام ہینڈل @faizaneshaykhulalam کا ذکر",
    },
    summary: {
      en: "Hindi print coverage highlighting the Urs of Hazrat Shaykh Abdul Quddus Gangohi (R.A.) at Rudauli Shareef and featuring our official Instagram handle @faizaneshaykhulalam.",
      roman: "Hindi akhbar Ujala Patrika ne Rudauli Shareef ke Urs ke saath hamare official Instagram @faizaneshaykhulalam ko bhi shaya kiya.",
      hi: "हिंदी दैनिक उजाला पत्रिका में रुदौली शरीफ़ के उर्स के साथ हमारे आधिकारिक इंस्टाग्राम @faizaneshaykhulalam का विशेष उल्लेख प्रकाशित हुआ।",
      ur: "ہندی اخبار اجالا پتریکا میں ردولی شریف کے عرس کے ساتھ ہمارے آفیشل انسٹاگرام ہینڈل کا خصوصی تذکرہ شائع ہوا۔",
    },
  },
  {
    id: "press-avadhnama",
    publication: "Avadhnama",
    languageLabel: "Urdu",
    date: "05.12.2026",
    image: "/images/press-avadhnama.jpg",
    headline: {
      en: "Spiritual Gathering & Scholarly Tributes at Khanqah-e-Shaykh-ul-Alam, Rudauli Shareef",
      roman: "Avadhnama mein Khanqah-e-Shaykh-ul-Alam Rudauli Shareef ke Urs ki report",
      hi: "अवधनामा में ख़ानक़ाह-ए-शैख़-उल-आलम रुदौली शरीफ़ के उर्स की रिपोर्ट",
      ur: "اودھ نامہ میں خانقاہِ شیخ العالم ردولی شریف میں عرسِ قطبِ عالم کی روحانی تقریب کی اشاعت",
    },
    summary: {
      en: "Regional Urdu coverage highlighting the Chishti Sabiri spiritual assembly and community hospitality at Rudauli Shareef.",
      roman: "Rudauli Shareef ki rohani nashist aur Chishti Sabiri riwayat par mabni ilaqai Urdu report.",
      hi: "रुदौली शरीफ़ की रूहानी मजलिस और चिश्ती साबरी परंपरा पर आधारित क्षेत्रीय उर्दू रिपोर्ट।",
      ur: "ردولی شریف کی روحانی مجلس اور چشتی صابری روایت پر مبنی علاقائی اردو اشاعت۔",
    },
  },
];
