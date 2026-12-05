import { MapPin, ShieldCheck } from "lucide-react";

export default function SajjadaNasheenCard() {
  return (
    <section className="relative overflow-hidden glass-card p-6 sm:p-8">
      <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#FFD6A5]/45 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#DBEAFE]/60 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:text-left">
        <div className="shrink-0 rounded-2xl border border-white/90 bg-white/85 p-2 shadow-[0_12px_32px_rgba(15,23,42,0.1)] ring-2 ring-[#d4af37]/50 backdrop-blur-xl">
          <img
            src="/images/nayyar-miyan.jpg"
            alt="Hazrat Shah Ammar Ahmad Ahmadi urf Naiyar Miyan Sahab Qibla"
            className="h-44 w-44 rounded-2xl object-cover object-top sm:h-48 sm:w-48"
          />
        </div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>19th &amp; Current Sajjada Nasheen</span>
          </div>

          <h2 className="font-display text-2xl font-extrabold leading-snug tracking-tight text-[#111827] sm:text-3xl">
            Hazrat Shah Ammar Ahmad Ahmadi urf Naiyar Miyan Sahab Qibla{" "}
            <span className="text-[#C26D2D]">(Maddazillahul Aali)</span>
          </h2>

          <p className="text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
            19th &amp; Current Sajjada Nasheen — Khanqah Huzoor Shaikh Ul Alam (R.A.), Rudauli
            Shareef, Ayodhya, Uttar Pradesh, India.
          </p>

          <div className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium text-slate-700">
            <MapPin className="h-3.5 w-3.5 text-orange-600" />
            <span>Khanqah Huzoor Shaikh Ul Alam (R.A.), Rudauli Shareef</span>
          </div>
        </div>
      </div>
    </section>
  );
}
