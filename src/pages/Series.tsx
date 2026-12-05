import { useState } from "react";
import { BookOpen, Clock, CheckCircle2 } from "lucide-react";
import { seriesData } from "../data/series";
import { useLanguage } from "../contexts/LanguageContext";

export default function Series() {
  const { t, isRTL, scriptClass } = useLanguage();
  const [activeId, setActiveId] = useState<string>("all");

  const visibleSeries =
    activeId === "all" ? seriesData : seriesData.filter((s) => s.id === activeId);

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-script text-xl font-semibold text-[#C26D2D]">
            Faizan E Shaykh Ul Alam Publications
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Official Literary &amp; Research Series
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Dedicated multi-script series preserving the epistles and scholarly heritage of the
            Chishti Sabiri elders.
          </p>
        </div>

        <div className="glass-pill inline-flex flex-wrap gap-1 self-start p-1">
          <button
            type="button"
            onClick={() => setActiveId("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              activeId === "all"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-[#111827]"
            }`}
          >
            All Series
          </button>
          {seriesData.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                activeId === s.id
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-[#111827]"
              }`}
            >
              {s.id === "maktubat-shah-muhibbullah" ? "Maktubat" : "Ilmi Khidmaat"}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-10">
        {visibleSeries.map((series) => (
          <section key={series.id} className="glass-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-6 md:flex-row md:items-start">
              <div className="space-y-2.5 max-w-3xl">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${series.accentGradient} px-3.5 py-1 text-xs font-semibold text-white shadow-sm`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{series.badge}</span>
                </span>

                <h2
                  dir={isRTL ? "rtl" : "ltr"}
                  className={`font-display text-2xl font-extrabold text-[#111827] ${scriptClass}`}
                >
                  {t(series.title)}
                </h2>

                <p
                  dir={isRTL ? "rtl" : "ltr"}
                  className={`text-sm font-semibold text-[#C26D2D] ${scriptClass}`}
                >
                  {t(series.subtitle)}
                </p>

                <p
                  dir={isRTL ? "rtl" : "ltr"}
                  className={`text-sm leading-relaxed text-slate-600 ${scriptClass}`}
                >
                  {t(series.description)}
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {series.items.map((ep) => (
                <article
                  key={ep.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-white/80 bg-white/75 p-5 shadow-sm transition hover:border-orange-200 hover:bg-white"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {ep.number}
                      </span>
                      {ep.status === "Published" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200/70">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>Read</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 border border-amber-200/70">
                          <Clock className="h-3 w-3" />
                          <span>Coming Soon</span>
                        </span>
                      )}
                    </div>

                    {ep.highlight && (
                      <p className="text-[11px] font-semibold text-orange-600">{ep.highlight}</p>
                    )}

                    <h3
                      dir={isRTL ? "rtl" : "ltr"}
                      className={`font-display text-base font-bold text-[#111827] ${scriptClass}`}
                    >
                      {t(ep.title)}
                    </h3>

                    <p
                      dir={isRTL ? "rtl" : "ltr"}
                      className={`text-xs leading-relaxed text-slate-600 ${scriptClass}`}
                    >
                      {t(ep.summary)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
