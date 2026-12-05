export interface SacredPlace {
  id: string;
  name: string;
  location: string;
  significance: string;
  highlights: string[];
}

export const placesData: SacredPlace[] = [
  {
    id: "dargah-rudauli",
    name: "Dargah Hazrat Makhdoom Shaykh Ahmad Abdul Haq (R.A.)",
    location: "Rudauli Shareef, District Ayodhya, Uttar Pradesh",
    significance:
      "The primary spiritual center of the Chishti Sabiri silsila in Awadh, visited by seekers from all faiths throughout the year and during the annual Urs.",
    highlights: ["Annual Urs (12–15 Jamadi-us-Sani)", "Historic Khanqah & Mosque", "Langar-e-Aam"],
  },
  {
    id: "saryu-riyazat",
    name: "Banks of the Saryu River",
    location: "Ayodhya / Rudauli Region, Uttar Pradesh",
    significance:
      "Associated with Hazrat Shaykh-ul-Alam's nine months of intense spiritual retreat (riyazat) and devotion.",
    highlights: ["Place of 9-month Riyazat", "Spiritual Heritage Site"],
  },
  {
    id: "panipat-dargah",
    name: "Dargah Hazrat Shah Jalaluddin Kabir-ul-Auliya (R.A.)",
    location: "Panipat, Haryana",
    significance:
      "The sacred court where Hazrat Shaykh Ahmad Abdul Haq took bay'ah, underwent spiritual discipline, and received Khilafat.",
    highlights: ["Chishti Sabiri Lineage Link", "Murshid's Resting Place"],
  },
  {
    id: "gangoh-dargah",
    name: "Dargah Hazrat Qutb-e-Alam Shaykh Abdul Quddus Gangohi (R.A.)",
    location: "Gangoh Shareef, Saharanpur, Uttar Pradesh",
    significance:
      "Shrine of the eminent Khalifa and chronicler of Shaykh-ul-Alam's teachings.",
    highlights: ["Author of Anwar-ul-Uyun", "Major Sabiri Center"],
  },
];
