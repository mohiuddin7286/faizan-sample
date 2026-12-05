import { MultiScriptText } from "../contexts/LanguageContext";

export interface SeriesEpisode {
  id: string;
  number: string;
  title: MultiScriptText;
  summary: MultiScriptText;
  status: "Published" | "Coming Soon";
  highlight?: string;
}

export interface LiterarySeries {
  id: string;
  slug: string;
  title: MultiScriptText;
  subtitle: MultiScriptText;
  badge: string;
  description: MultiScriptText;
  accentGradient: string;
  items: SeriesEpisode[];
}

export const seriesData: LiterarySeries[] = [
  {
    id: "maktubat-shah-muhibbullah",
    slug: "maktubat-e-shah-muhibbullah",
    title: {
      en: "Maktubat E Shah Muhibbullah Allahabadi",
      roman: "Maktubat E Shah Muhibbullah Allahabadi",
      hi: "मकतूबात-ए-शाह मुहिब्बुल्लाह इलाहाबादी",
      ur: "مکتوباتِ شاہ محب اللہ الہ آبادی",
    },
    subtitle: {
      en: "Epistles & Spiritual Letters of the Great Chishti Sabiri Scholar of Allahabad",
      roman: "Allahabad ke Azeem Chishti Sabiri Aalim ke Rohani Khutoot",
      hi: "इलाहाबाद के अज़ीम चिश्ती साबरी आलिम के रूहानी ख़ुतूत",
      ur: "الہ آباد کے عظیم چشتی صابری عالم کے روحانی خطوط و مکاتیب",
    },
    badge: "Epistolary Series",
    description: {
      en: "A curated multi-script presentation of the profound letters of Hazrat Shaykh Muhibbullah Allahabadi (R.A., 1587–1648 CE), illuminating Wahdat-ul-Wujud, spiritual etiquette, and the Chishti Sabiri path.",
      roman: "Hazrat Shaykh Muhibbullah Allahabadi (R.A., 1587–1648 CE) ke ilmi aur rohani maktubat ka silsila, jo Wahdat-ul-Wujud aur Silsila-e-Sabiriya ki hikmat ko roshan karta hai.",
      hi: "हज़रत शैख़ मुहिब्बुल्लाह इलाहाबादी (र.अ., 1587–1648 ई.) के इल्मी और रूहानी मकतूबात का सिलसिला, जो वहदत-उल-वुजूद और सिलसिला-ए-साबरिया की हिकमत को रोशन करता है।",
      ur: "حضرت شیخ محب اللہ الہ آبادیؒ (1587–1648ء) کے علمی و روحانی مکتوبات کا سلسلہ، جو وحدت الوجود، آدابِ سلوک اور سلسلہ چشتیہ صابریہ کی حکمت کو روشن کرتا ہے۔",
    },
    accentGradient: "from-orange-500 to-amber-500",
    items: [
      {
        id: "maktub-01",
        number: "Letter 01",
        status: "Published",
        highlight: "Wahdat-ul-Wujud & Humility",
        title: {
          en: "On Knowing the Real & Guarding the Heart",
          roman: "Ma'rifat-e-Haq aur Dil ki Hifazat",
          hi: "मा'रिफ़त-ए-हक़ और दिल की हिफ़ाज़त",
          ur: "معرفتِ حق اور دل کی حفاظت",
        },
        summary: {
          en: "Introductory epistle explaining how true knowledge humbles the seeker and awakens compassion for all creation.",
          roman: "Ibtidai maktub jismein bataya gaya hai ke asal ma'rifat talib mein inkisari aur khalq ke liye rahmat paida karti hai.",
          hi: "प्रारंभिक पत्र जिसमें बताया गया है कि सच्ची मा'रिफ़त साधक में विनम्रता और समस्त सृष्टि के प्रति करुणा जगाती है।",
          ur: "ابتدائی مکتوب جس میں بیان کیا گیا ہے کہ حقیقی معرفت طالب میں انکساری اور مخلوقِ خدا کے لیے شفقت پیدا کرتی ہے۔",
        },
      },
      {
        id: "maktub-02",
        number: "Letter 02",
        status: "Published",
        highlight: "Adab of the Sabiri Path",
        title: {
          en: "Spiritual Discipline & Remembrance (Zikr-e-Haq)",
          roman: "Riyazat-o-Mujahida aur Zikr-e-Haq",
          hi: "रियाज़त-ओ-मुजाहिदा और ज़िक्र-ए-हक़",
          ur: "ریاضت و مجاہدہ اور ذکرِ حق",
        },
        summary: {
          en: "Guidance addressed to disciples on balancing outward Shariah observance with inward absorption in Divine Truth.",
          roman: "Muridon ke naam hidayat ke zahiri shari'at ki pabandi aur batini zikr mein tawazun kaise rakhein.",
          hi: "मुरीदों के नाम हिदायत कि ज़ाहिरी शरीअत की पाबंदी और बातिनी ज़िक्र में संतुलन कैसे रखें।",
          ur: "مریدین کے نام ہدایت کہ ظاہری شریعت کی پابندی اور باطنی ذکر میں توازن کس طرح قائم رکھا جائے۔",
        },
      },
      {
        id: "maktub-03",
        number: "Letter 03",
        status: "Coming Soon",
        highlight: "Dialogue with Dara Shikoh",
        title: {
          en: "Epistle on Universal Benevolence & Justice",
          roman: "Adl-o-Insaaf aur Aam Rahmat par Maktub",
          hi: "अद्ल-ओ-इंसाफ़ और आम रहमत पर मकतूब",
          ur: "عدل و انصاف اور عام رحمت پر مکتوب",
        },
        summary: {
          en: "Forthcoming annotated edition of Shah Muhibbullah's celebrated counsel on governance without religious discrimination.",
          roman: "Shah Muhibbullah (R.A.) ki mashhoor naseehat jo bila-tafreeq adl aur khidmat-e-khalq par mabni hai.",
          hi: "शाह मुहिब्बुल्लाह (र.अ.) की प्रसिद्ध नसीहत जो बिना किसी भेदभाव के न्याय और जनसेवा पर आधारित है।",
          ur: "شاہ محب اللہؒ کی مشہور نصیحت کا تشریحی سلسلہ جو بلا تفریق عدل و خدمتِ خلق پر مبنی ہے۔",
        },
      },
    ],
  },
  {
    id: "chishtiya-ilmi-khidmaat",
    slug: "silsila-e-chishtiya-ilmi-khidmaat",
    title: {
      en: "Silsila E Chishtiya Ke Buzurgon Ki Ilmi Khidmaat",
      roman: "Silsila E Chishtiya Ke Buzurgon Ki Ilmi Khidmaat",
      hi: "सिलसिला-ए-चिश्तिया के बुज़ुर्गों की इल्मी ख़िदमात",
      ur: "سلسلہ چشتیہ کے بزرگوں کی علمی خدمات",
    },
    subtitle: {
      en: "Scholarly, Literary & Educational Contributions of the Masters of the Chishti Order",
      roman: "Chishti Sabiri Mashaaikh ki Ilmi, Adabi aur Taleemi Khidmaat",
      hi: "चिश्ती साबरी मशाइख़ की इल्मी, अदबी और तालीमी ख़िदमात",
      ur: "مشائخِ چشتیہ صابریہ کی علمی، ادبی اور تعلیمی خدمات کا تذکرہ",
    },
    badge: "Research & Heritage Series",
    description: {
      en: "Documenting how Chishti Sabiri elders combined deep spiritual realization with scholarship, Malfuzat literature, vernacular poetry, and madrasa-khanqah education across North India.",
      roman: "Is silsile mein bayan kiya jata hai ke Chishti Sabiri buzurgon ne rohaniyat ke saath ilm, malfuzat, adab aur taleem ke charagh kaise roshan kiye.",
      hi: "इस सिलसिले में बताया गया है कि चिश्ती साबरी बुज़ुर्गों ने रूहानियत के साथ इल्म, मलफ़ूज़ात, अदब और तालीम के चराग़ कैसे रोशन किए।",
      ur: "اس سلسلے میں اس بات کو اجاگر کیا گیا ہے کہ اکابرِ چشتیہ صابریہ نے روحانیت کے ساتھ علم، ملفوظات، ادب اور تعلیم کے چراغ کیسے روشن کیے۔",
    },
    accentGradient: "from-indigo-600 to-sky-500",
    items: [
      {
        id: "ilmi-01",
        number: "Part 01",
        status: "Published",
        highlight: "Rudauli Khanqah & Malfuzat",
        title: {
          en: "Hazrat Shaykh Ahmad Abdul Haq Rudaulvi & Khanqah Pedagogy",
          roman: "Hazrat Shaykh Ahmad Abdul Haq Rudaulvi aur Khanqahi Taleem",
          hi: "हज़रत शैख़ अहमद अब्दुल हक़ रुदौलवी और ख़ानक़ाही तालीम",
          ur: "حضرت شیخ احمد عبدالحق ردولویؒ اور خانقاہی تعلیم",
        },
        summary: {
          en: "Examining the intellectual circle of Rudauli Shareef, preserved in Anwar-ul-Uyun, blending prophetic ethics, Zikr-e-Haq, and community service.",
          roman: "Anwar-ul-Uyun ki roshni mein Rudauli Shareef ki ilmi o rohani darsgah aur akhlaqi tarbiyat ka jaiza.",
          hi: "अनवार-उल-उयून की रोशनी में रुदौली शरीफ़ की इल्मी व रूहानी दरसगाह और अख़लाक़ी तरबियत का जायज़ा।",
          ur: "انوار العیون کی روشنی میں ردولی شریف کی علمی و روحانی درسگاہ اور اخلاقی تربیت کا جائزہ۔",
        },
      },
      {
        id: "ilmi-02",
        number: "Part 02",
        status: "Published",
        highlight: "Anwar-ul-Uyun & Rushdnama",
        title: {
          en: "Qutb-e-Alam Shaykh Abdul Quddus Gangohi (R.A.)",
          roman: "Qutb-e-Alam Shaykh Abdul Quddus Gangohi ki Tasaneef",
          hi: "क़ुत्ब-ए-आलम शैख़ अब्दुल क़ुद्दूस गंगोही की तसानीफ़",
          ur: "قطبِ عالم شیخ عبدالقدوس گنگوہیؒ کی علمی تصانیف",
        },
        summary: {
          en: "Exploring Rushdnama, Maktubat-e-Quddusiya, and Anwar-ul-Uyun—bridging Persian Sufi philosophy with Hindavi mystic verse.",
          roman: "Rushdnama, Maktubat-e-Quddusiya aur Anwar-ul-Uyun ke zariye Farsi aur Hindavi sufi adab ka azeem sarmaya.",
          hi: "रुश्दनामा, मकतूबात-ए-क़ुद्दूसिया और अनवार-उल-उयून के ज़रिए फ़ारसी और हिंदवी सूफ़ी अदब का अज़ीम सरमाया।",
          ur: "رشد نامہ، مکتوباتِ قدوسیہ اور انوار العیون کے ذریعے فارسی اور ہندوی صوفی ادب کا عظیم سرمایہ۔",
        },
      },
      {
        id: "ilmi-03",
        number: "Part 03",
        status: "Coming Soon",
        highlight: "Haft Aqalim & Sharh-e-Fusus",
        title: {
          en: "Shah Muhibbullah Allahabadi's Philosophical Legacy",
          roman: "Shah Muhibbullah Allahabadi ki Ilmi aur Tasnufi Khidmaat",
          hi: "शाह मुहिब्बुल्लाह इलाहाबादी की इल्मी और तसनीफ़ी ख़िदमात",
          ur: "شاہ محب اللہ الہ آبادیؒ کی علمی و تصنیفی خدمات",
        },
        summary: {
          en: "Upcoming study of Shah Muhibbullah's commentaries on Ibn Arabi and his influence on seventeenth-century Indian scholarship.",
          roman: "Satrahvin sadi ke Hindustani ilm-o-irfan par Shah Muhibbullah (R.A.) ki shuruhaat aur tasaneef ka asar.",
          hi: "सत्रहवीं सदी के हिंदुस्तानी इल्म-ओ-इरफ़ान पर शाह मुहिब्बुल्लाह (र.अ.) की तसानीफ़ का गहरा असर।",
          ur: "سترہویں صدی کے ہندوستانی علم و عرفان پر شاہ محب اللہ الہ آبادیؒ کی شروحات اور تصانیف کا گہرا اثر۔",
        },
      },
    ],
  },
];
