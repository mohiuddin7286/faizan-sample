import { Link } from "react-router-dom";
import { saintsData } from "../../data/saints";
import { useLanguage } from "../../contexts/LanguageContext";

export default function FeaturedSaints() {
  const { t, isRTL, scriptClass } = useLanguage();

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-script text-xl font-semibold text-[#C26D2D]">
              Chishti Sabiri Lineage
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#111827]">
              Luminaries of the Silsila
            </h2>
          </div>
          <Link to="/saints" className="text-xs font-semibold text-orange-600 hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {saintsData.slice(0, 2).map((saint) => (
            <div key={saint.id} className="glass-card-hover space-y-3 p-6">
              <span className="text-xs font-semibold text-[#C26D2D]">{saint.era}</span>
              <h3
                dir={isRTL ? "rtl" : "ltr"}
                className={`font-display text-lg font-bold text-[#111827] ${scriptClass}`}
              >
                {t(saint.name)}
              </h3>
              <p className="text-xs font-medium text-slate-500">{saint.shrine}</p>
              <p
                dir={isRTL ? "rtl" : "ltr"}
                className={`text-sm text-slate-600 ${scriptClass}`}
              >
                {t(saint.summary)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
