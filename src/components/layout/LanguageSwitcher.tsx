import { ScriptLang, useLanguage } from "../../contexts/LanguageContext";

const OPTIONS: { code: ScriptLang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "roman", label: "Roman" },
  { code: "hi", label: "हिंदी" },
  { code: "ur", label: "اردو" },
];

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Select script language"
      className="inline-flex items-center gap-0.5 rounded-full border border-slate-200/80 bg-white/80 p-1 shadow-sm backdrop-blur-md"
    >
      {OPTIONS.map((opt) => (
        <button
          key={opt.code}
          type="button"
          onClick={() => setLang(opt.code)}
          aria-pressed={lang === opt.code}
          className={`rounded-full px-2.5 py-1 text-xs font-medium transition-all ${
            lang === opt.code
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
