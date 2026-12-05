import { saintsData } from "../data/saints";
import { useLanguage } from "../contexts/LanguageContext";

export default function Saints() {
  const { t, isRTL, scriptClass } = useLanguage();

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div>
        <p className="font-script text-xl font-semibold text-[#C26D2D]">
          Silsila-e-Chishtiya Sabiriya
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
          Auliya of the Lineage
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {saintsData.map((saint) => (
          <article key={saint.id} className="glass-card space-y-3 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="glass-pill px-3 py-1 font-semibold text-orange-600">
                {saint.silsila}
              </span>
              <span className="font-medium text-slate-500">{saint.era}</span>
            </div>
            <h2
              dir={isRTL ? "rtl" : "ltr"}
              className={`font-display text-xl font-bold text-[#111827] ${scriptClass}`}
            >
              {t(saint.name)}
            </h2>
            <p className="text-xs font-semibold text-[#C26D2D]">{saint.title}</p>
            <p
              dir={isRTL ? "rtl" : "ltr"}
              className={`text-sm leading-relaxed text-slate-600 ${scriptClass}`}
            >
              {t(saint.summary)}
            </p>
            <div className="flex flex-wrap justify-between gap-2 border-t border-slate-200/70 pt-3 text-xs text-slate-500">
              <span>{saint.shrine}</span>
              <span className="font-semibold text-orange-600">Urs: {saint.ursDate}</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
