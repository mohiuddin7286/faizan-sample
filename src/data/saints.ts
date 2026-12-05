import { MultiScriptText } from "../contexts/LanguageContext";

export interface Saint {
  id: string;
  name: MultiScriptText;
  title: string;
  silsila: string;
  era: string;
  shrine: string;
  ursDate: string;
  summary: MultiScriptText;
}

export const saintsData: Saint[] = [
  {
    id: "shaykh-ahmad-abdul-haq",
    name: {
      en: "Hazrat Makhdoom Shaykh Ahmad Abdul Haq Rudaulvi (R.A.)",
      roman: "Hazrat Makhdoom Shaykh Ahmad Abdul Haq Rudaulvi (R.A.)",
      hi: "हज़रत मख़दूम शैख़ अहमद अब्दुल हक़ रुदौलवी (र.अ.)",
      ur: "حضرت مخدوم شیخ احمد عبدالحق ردولوی رحمۃ اللہ علیہ",
    },
    title: "Shaykh-ul-Alam • Mujaddid-e-Silsila-e-Sabiriya • Sahib-e-Tosha",
    silsila: "Chishti Sabiri",
    era: "737 AH – 837 AH (1337 – 1434 CE)",
    shrine: "Rudauli Shareef, Ayodhya, Uttar Pradesh",
    ursDate: "12–15 Jamadi-us-Sani",
    summary: {
      en: "Born in Rudauli into the noble Farooqi lineage, he received Khilafat from Hazrat Shah Jalaluddin Kabir-ul-Auliya Panipati (R.A.) and established the Khanqah at Rudauli Shareef, becoming the revitalizer of the Chishti Sabiri order.",
      roman: "Rudauli Shareef mein Farooqi khandan mein paida hue. Hazrat Shah Jalaluddin Kabir-ul-Auliya Panipati (R.A.) se khilafat paayi aur Rudauli mein Khanqah qaim kar ke Silsila-e-Chishtiya Sabiriya ko farogh diya.",
      hi: "रुदौली शरीफ़ में फ़ारूक़ी ख़ानदान में पैदा हुए। हज़रत शाह जलालुद्दीन कबीर-उल-औलिया पानीपती (र.अ.) से ख़िलाफ़त पाई और रुदौली में ख़ानक़ाह क़ायम कर सिलसिला-ए-चिश्तिया साबिरिया को फ़रोग़ दिया।",
      ur: "ردولی شریف میں فاروقی خاندان میں پیدا ہوئے۔ حضرت شاہ جلال الدین کبیر الاولیاء پانی پتیؒ سے خلافت پائی اور ردولی میں خانقاہ قائم کر کے سلسلہ چشتیہ صابریہ کی تجدید فرمائی۔",
    },
  },
  {
    id: "jalaluddin-panipati",
    name: {
      en: "Hazrat Shah Jalaluddin Kabir-ul-Auliya Panipati (R.A.)",
      roman: "Hazrat Shah Jalaluddin Kabir-ul-Auliya Panipati (R.A.)",
      hi: "हज़रत शाह जलालुद्दीन कबीर-उल-औलिया पानीपती (र.अ.)",
      ur: "حضرت شاہ جلال الدین کبیر الاولیاء پانی پتی رحمۃ اللہ علیہ",
    },
    title: "Murshid of Shaykh-ul-Alam",
    silsila: "Chishti Sabiri",
    era: "d. 765 AH (1364 CE)",
    shrine: "Panipat, Haryana",
    ursDate: "13 Rabi-ul-Awwal",
    summary: {
      en: "Khalifa of Hazrat Shamsuddin Turk Panipati (R.A.) and the spiritual master who bestowed the title 'Abdul Haq' and Khilafat upon Hazrat Shaykh Ahmad Abdul Haq Rudaulvi (R.A.).",
      roman: "Hazrat Shamsuddin Turk Panipati (R.A.) ke khalifa aur Shaykh-ul-Alam ke Peer-o-Murshid, jinhon ne Aap ko 'Abdul Haq' ka khitab aur khilafat ata farmaayi.",
      hi: "हज़रत शम्सुद्दीन तुर्क पानीपती (र.अ.) के ख़लीफ़ा और शैख़-उल-आलम के पीर-ओ-मुर्शिद, जिन्होंने आप को 'अब्दुल हक़' का ख़िताब और ख़िलाफ़त अता फ़रमाई।",
      ur: "حضرت شمس الدین ترک پانی پتیؒ کے خلیفہ اور شیخ العالم کے پیر و مرشد، جنہوں نے آپ کو 'عبدالحق' کا خطاب اور خلافت عطا فرمائی۔",
    },
  },
  {
    id: "shaykh-muhammad-aarif",
    name: {
      en: "Hazrat Shaykh Muhammad Aarif Rudaulvi (R.A.)",
      roman: "Hazrat Shaykh Muhammad Aarif Rudaulvi (R.A.)",
      hi: "हज़रत शैख़ मुहम्मद आरिफ़ रुदौलवी (र.अ.)",
      ur: "حضرت شیخ محمد عارف ردولوی رحمۃ اللہ علیہ",
    },
    title: "Sahabzada & Sajjada Nashin",
    silsila: "Chishti Sabiri",
    era: "15th Century CE",
    shrine: "Rudauli Shareef, Ayodhya, Uttar Pradesh",
    ursDate: "Rudauli Shareef",
    summary: {
      en: "Beloved son and chief spiritual successor of Hazrat Shaykh Ahmad Abdul Haq Rudaulvi (R.A.), who carried forward the Chishti Sabiri Khanqah at Rudauli Shareef.",
      roman: "Hazrat Shaykh Ahmad Abdul Haq Rudaulvi (R.A.) ke sahabzade aur janashin, jinhon ne Rudauli Shareef ki Khanqah aur faizan ko aage badhaya.",
      hi: "हज़रत शैख़ अहमद अब्दुल हक़ रुदौलवी (र.अ.) के साहबज़ादे और जानशीन, जिन्होंने रुदौली शरीफ़ की ख़ानक़ाह और फ़ैज़ान को आगे बढ़ाया।",
      ur: "حضرت شیخ احمد عبدالحق ردولویؒ کے صاحبزادے اور جانشین، جنہوں نے ردولی شریف کی خانقاہ اور فیضان کو آگے بڑھایا۔",
    },
  },
  {
    id: "abdul-quddus-gangohi",
    name: {
      en: "Hazrat Qutb-e-Alam Shaykh Abdul Quddus Gangohi (R.A.)",
      roman: "Hazrat Qutb-e-Alam Shaykh Abdul Quddus Gangohi (R.A.)",
      hi: "हज़रत क़ुत्ब-ए-आलम शैख़ अब्दुल क़ुद्दूस गंगोही (र.अ.)",
      ur: "حضرت قطب عالم شیخ عبدالقدوس گنگوہی رحمۃ اللہ علیہ",
    },
    title: "Qutb-e-Alam • Author of Rushdnama & Anwar-ul-Uyun",
    silsila: "Chishti Sabiri",
    era: "860 AH – 944 AH (1456 – 1537 CE)",
    shrine: "Gangoh Shareef, Saharanpur, Uttar Pradesh",
    ursDate: "23 Jamadi-us-Sani",
    summary: {
      en: "Renowned Sufi scholar and spiritual heir of the Rudauli Khanqah who compiled the malfuzat and biography of Shaykh Ahmad Abdul Haq Rudaulvi in Anwar-ul-Uyun.",
      roman: "Rudauli Khanqah ke azeem faiz-yafta buzurg jinhon ne 'Anwar-ul-Uyun' mein Shaykh Ahmad Abdul Haq Rudaulvi (R.A.) ke halaat aur malfuzat qalam-band kiye.",
      hi: "रुदौली ख़ानक़ाह के अज़ीम फ़ैज़-याफ़्ता बुज़ुर्ग जिन्होंने 'अनवार-उल-उयून' में शैख़ अहमद अब्दुल हक़ रुदौलवी (र.अ.) के हालात और मलफ़ूज़ात क़लम-बंद किए।",
      ur: "ردولی خانقاہ کے عظیم فیض یافتہ بزرگ جنہوں نے 'انوار العیون' میں شیخ احمد عبدالحق ردولویؒ کے حالات اور ملفوظات قلمبند کیے۔",
    },
  },
];
