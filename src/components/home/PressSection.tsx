import { useEffect, useState } from "react";
import { Instagram, Newspaper, Maximize2, X } from "lucide-react";
import { pressData, PressClipping } from "../../data/press";
import { useLanguage } from "../../contexts/LanguageContext";

export default function PressSection() {
  const { t, isRTL, scriptClass } = useLanguage();
  const [activeClipping, setActiveClipping] = useState<PressClipping | null>(null);

  useEffect(() => {
    if (!activeClipping) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveClipping(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeClipping]);

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-script text-xl font-semibold text-[#C26D2D]">
              Print &amp; Media Highlights • 05 December 2026
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#111827]">
              In the Press &amp; Media Coverage
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Newspaper coverage of the Urs of Qutb-e-Alam Hazrat Shaykh Abdul Quddus Gangohi
              (R.A.) organized at Khanqah Huzoor Shaykh-ul-Alam, Rudauli Shareef.
            </p>
          </div>

          <a
            href="https://www.instagram.com/faizaneshaykhulalam"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-pill inline-flex items-center gap-2 self-start px-4 py-2 text-xs font-semibold text-[#111827] transition hover:border-orange-300 hover:bg-white sm:self-auto"
          >
            <Instagram className="h-4 w-4 text-orange-600" />
            <span>Follow on Instagram</span>
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pressData.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveClipping(item)}
              className="glass-card-hover group flex flex-col overflow-hidden text-left"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={`${item.publication} newspaper clipping (${item.date})`}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />

                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="glass-pill px-2.5 py-0.5 text-[11px] font-semibold text-[#111827]">
                    {item.languageLabel} • {item.date}
                  </span>
                  {item.featuredInstagram && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                      <Instagram className="h-3 w-3" />
                      <span>@faizaneshaykhulalam Featured</span>
                    </span>
                  )}
                </div>

                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#111827] shadow-sm">
                  <Maximize2 className="h-3 w-3 text-orange-600" />
                  <span>Read Clipping</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-600">
                    <Newspaper className="h-3.5 w-3.5" />
                    <span>{item.publication}</span>
                  </div>
                  <h3
                    dir={isRTL ? "rtl" : "ltr"}
                    className={`text-sm font-bold leading-snug text-[#111827] ${scriptClass}`}
                  >
                    {t(item.headline)}
                  </h3>
                  <p
                    dir={isRTL ? "rtl" : "ltr"}
                    className={`text-xs leading-relaxed text-slate-600 ${scriptClass}`}
                  >
                    {t(item.summary)}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeClipping && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeClipping.publication} Press Clipping`}
          onClick={() => setActiveClipping(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/80 bg-[#FDFBF7]/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 px-6 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-lg font-bold text-[#111827]">
                    {activeClipping.publication}
                  </span>
                  <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-[#C26D2D]">
                    {activeClipping.languageLabel} • {activeClipping.date}
                  </span>
                  {activeClipping.featuredInstagram && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                      <Instagram className="h-3 w-3" />
                      <span>@faizaneshaykhulalam in Print</span>
                    </span>
                  )}
                </div>
                <p
                  dir={isRTL ? "rtl" : "ltr"}
                  className={`mt-1 text-xs text-slate-600 ${scriptClass}`}
                >
                  {t(activeClipping.headline)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveClipping(null)}
                aria-label="Close press clipping"
                className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-auto bg-slate-100/70 p-4 sm:p-6">
              <img
                src={activeClipping.image}
                alt={`${activeClipping.publication} full newspaper clipping`}
                className="mx-auto max-h-[68vh] w-auto rounded-2xl border border-white shadow-md object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
