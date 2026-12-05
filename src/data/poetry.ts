import { MultiScriptText } from "../contexts/LanguageContext";

export interface VerseItem {
  id: string;
  title: string;
  poet: string;
  form: "Manqabat" | "Kalaam" | "Couplet";
  theme: "Haq" | "Ishq" | "Rudauli" | "Tasawwuf";
  lines: MultiScriptText[];
}

export const poetryData: VerseItem[] = [
  {
    id: "haq-haq-haq",
    title: "Nara-e-Haq — Rudauli Shareef",
    poet: "Traditional Chishti Sabiri Manqabat",
    form: "Manqabat",
    theme: "Haq",
    lines: [
      {
        en: "Every breath echoes 'Haq, Haq, Haq' in the sanctuary of Rudauli,",
        roman: "Har nafas mein goonjta hai 'Haq, Haq, Haq' Rudauli mein,",
        hi: "हर नफ़स में गूंजता है 'हक़, हक़, हक़' रुदौली में,",
        ur: "ہر نفس میں گونجتا ہے حق حق حق ردولی میں،",
      },
      {
        en: "Where Shaykh-ul-Alam's mercy turns broken hearts to gold.",
        roman: "Shaykh-ul-Alam ke karam se dil sanwar jaate hain.",
        hi: "शैख़-उल-आलम के करम से दिल सँवर जाते हैं।",
        ur: "شیخ العالم کے کرم سے دل سنور جاتے ہیں۔",
      },
    ],
  },
  {
    id: "sabiri-faizan",
    title: "Faizan-e-Sabiri",
    poet: "Silsila-e-Chishtiya Sabiriya",
    form: "Kalaam",
    theme: "Rudauli",
    lines: [
      {
        en: "From Kaliyar to Panipat, and from Panipat to Rudauli's sacred dust,",
        roman: "Kaliyar se Panipat tak, aur Panipat se Rudauli ki khaak tak,",
        hi: "कलियर से पानीपत तक, और पानीपत से रुदौली की ख़ाक तक,",
        ur: "کلیر سے پانی پت تک، اور پانی پت سے ردولی کی خاک تک،",
      },
      {
        en: "The lamp of Sabir's devotion burns eternal in every seeker's chest.",
        roman: "Shama-e-Sabiri har talib ke seene mein roshan hai.",
        hi: "शमा-ए-साबिरी हर तालिब के सीने में रोशन है।",
        ur: "شمعِ صابری ہر طالب کے سینے میں روشن ہے۔",
      },
    ],
  },
  {
    id: "khudi-se-fana",
    title: "Fana fi'l-Haq",
    poet: "Sufi Couplet (Tasawwuf)",
    form: "Couplet",
    theme: "Tasawwuf",
    lines: [
      {
        en: "Leave behind the noise of fame and pride, O seeker of Truth,",
        roman: "Chhod de shohrat-o-khudi ka shor, ae talib-e-Haq,",
        hi: "छोड़ दे शोहरत-ओ-ख़ुदी का शोर, ऐ तालिब-ए-हक़,",
        ur: "چھوڑ دے شہرت و خودی کا شور، اے طالبِ حق،",
      },
      {
        en: "True provision (Tosha) is sincerity in service to God's creation.",
        roman: "Asal tosha to khalq-e-Khuda ki be-laus khidmat hai.",
        hi: "असल तोशा तो ख़ल्क़-ए-ख़ुदा की बे-लौस ख़िदमत है।",
        ur: "اصل توشہ تو خلقِ خدا کی بے لوث خدمت ہے۔",
      },
    ],
  },
];
