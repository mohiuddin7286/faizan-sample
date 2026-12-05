import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { VerseItem } from "../../data/poetry";
import { useLanguage } from "../../contexts/LanguageContext";

export default function VerseCard({ verse }: { verse: VerseItem }) {
  const { t, isRTL, scriptClass } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = verse.lines.map((line) => t(line)).join("\n");
    navigator.clipboard.writeText(`${text}\n— ${verse.poet}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <article className="glass-card-hover flex flex-col justify-between gap-5 p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="glass-pill px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C26D2D]">
          {verse.form} • {verse.theme}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-orange-600"
          title="Copy verse"
          aria-label="Copy verse"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>

      <div dir={isRTL ? "rtl" : "ltr"} className={`space-y-2 py-2 ${scriptClass}`}>
        {verse.lines.map((line, i) => (
          <p
            key={i}
            className={
              isRTL
                ? "text-xl font-medium text-[#111827]"
                : "text-base font-medium text-[#111827] sm:text-lg"
            }
          >
            {t(line)}
          </p>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs text-slate-500">
        <span className="font-semibold text-[#111827]">{verse.title}</span>
        <span>{verse.poet}</span>
      </div>
    </article>
  );
}
