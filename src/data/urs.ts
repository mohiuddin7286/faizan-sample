export interface UrsEvent {
  id: string;
  saint: string;
  hijriDate: string;
  location: string;
  rituals: string[];
}

export const ursData: UrsEvent[] = [
  {
    id: "urs-shaykh-ul-alam",
    saint: "Hazrat Makhdoom Shaykh Ahmad Abdul Haq Rudaulvi (R.A.)",
    hijriDate: "12 – 15 Jamadi-us-Sani",
    location: "Rudauli Shareef, Ayodhya, UP",
    rituals: ["Parcham Kushai", "Mehfil-e-Sama (Qawwali)", "Qul Shareef on 15 Jamadi-us-Sani", "Langar-e-Aam"],
  },
  {
    id: "urs-sabir-pak",
    saint: "Hazrat Makhdoom Alauddin Ali Ahmad Sabir Kalyari (R.A.)",
    hijriDate: "1 – 14 Rabi-ul-Awwal",
    location: "Kaliyar Shareef, Haridwar, Uttarakhand",
    rituals: ["Chadar Poshi", "Mehfil-e-Milad", "Qul Shareef on 13 Rabi-ul-Awwal"],
  },
  {
    id: "urs-kabir-ul-auliya",
    saint: "Hazrat Shah Jalaluddin Kabir-ul-Auliya (R.A.)",
    hijriDate: "13 Rabi-ul-Awwal",
    location: "Panipat, Haryana",
    rituals: ["Quran Khwani", "Sama & Dua"],
  },
  {
    id: "urs-gangohi",
    saint: "Hazrat Qutb-e-Alam Shaykh Abdul Quddus Gangohi (R.A.)",
    hijriDate: "23 Jamadi-us-Sani",
    location: "Gangoh Shareef, Saharanpur, UP",
    rituals: ["Tadhkira-e-Auliya", "Qul Shareef"],
  },
];
