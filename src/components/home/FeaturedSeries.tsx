import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { seriesData } from "../../data/series";
import { useLanguage } from "../../contexts/LanguageContext";

export default function FeaturedSeries() {
  const { t, isRTL, scriptClass } = useLanguage();

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-script text-xl font-semibold text-[#C26D2D]">
              Official Publications &amp; Research
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#111827]">
              Launched Literary Series
            </h2>
          </div>
          <Link
            to="/series"
            className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:underline"
          >
            <span>Open all series</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {seriesData.map((series) => (
            <article
              key={series.id}
              className="glass-card-hover flex flex-col justify-between gap-5 p-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${series.accentGradient} px-3 py-1 text-[11px] font-semibold text-white shadow-sm`}
                  >
                    <BookOpen className="h-3 w-3" />
                    <span>{series.badge}</span>
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {series.items.length} Releases
                  </span>
                </div>

                <h3
                  dir={isRTL ? "rtl" : "ltr"}
                  className={`font-display text-xl font-bold text-[#111827] ${scriptClass}`}
                >
                  {t(series.title)}
                </h3>

                <p
                  dir={isRTL ? "rtl" : "ltr"}
                  className={`text-xs font-medium text-[#C26D2D] ${scriptClass}`}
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

              <div className="flex items-center justify-between border-t border-slate-200/70 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {series.items.slice(0, 2).map((ep) => (
                    <span
                      key={ep.id}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {ep.number}
                    </span>
                  ))}
                </div>
                <Link
                  to="/series"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-700"
                >
                  <span>Read Series</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
