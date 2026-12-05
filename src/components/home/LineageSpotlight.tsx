import { Link } from "react-router-dom";
import { ArrowUpRight, Crown, GitBranch, ShieldCheck, Users } from "lucide-react";

const LINEAGE_CARDS = [
  {
    id: "spiritual",
    to: "/lineage?tab=spiritual",
    title: "Spiritual Tree (Shajra-e-Tareeqat)",
    meta: "23 Sacred Links • Silsila-e-Chishtiya Sabiriya",
    subtext:
      "From Prophet Muhammad (S.A.W.) to Hazrat Makhdoom Shaykh Ahmad Abdul Haq Rudaulvi (R.A.).",
    icon: GitBranch,
  },
  {
    id: "genealogical",
    to: "/lineage?tab=genealogical",
    title: "Genealogical Tree (Shajra-e-Nasab)",
    meta: "23 Generations • Noble Farooqi Lineage",
    subtext:
      "Direct ancestral lineage from Syeduna Umar bin Al-Khattab (R.A.) to Shaykh-ul-Alam (R.A.).",
    icon: Users,
  },
  {
    id: "sajjadgaan",
    to: "/lineage?tab=sajjadgaan",
    title: "Custodians (Sajjadgaan)",
    meta: "19 Custodians • Khanqah Rudauli Shareef",
    subtext:
      "Unbroken chain of Sajjada Nasheen from Hazrat Shaykh-ul-Alam (R.A.) to the present.",
    icon: Crown,
  },
];

export default function LineageSpotlight() {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6">
          <p className="font-script text-xl font-semibold text-[#C26D2D]">
            Living Custodianship &amp; Sacred Shajra
          </p>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#111827]">
            Sajjada Nasheen &amp; Lineage Trees
          </h2>
        </div>

        {/* Part A — Current Sajjada Nasheen Feature Card */}
        <article className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/65 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl sm:p-8">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#FFD6A5]/45 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#DBEAFE]/60 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:text-left">
            <div className="shrink-0">
              <img
                src="/images/nayyar-miyan.jpg"
                alt="Hazrat Shah Ammar Ahmad Ahmadi urf Naiyar Miyan Sahab Qibla"
                className="h-44 w-44 rounded-2xl object-cover object-top shadow-md ring-2 ring-amber-500/40 sm:h-48 sm:w-48"
              />
            </div>

            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-100/80 px-3.5 py-1 text-xs font-semibold text-[#C26D2D]">
                <ShieldCheck className="h-3.5 w-3.5 text-orange-600" />
                <span>19th &amp; Current Sajjada Nasheen</span>
              </span>

              <h3 className="font-display text-2xl font-extrabold leading-snug tracking-tight text-[#111827] sm:text-3xl">
                Hazrat Shah Ammar Ahmad Ahmadi urf Naiyar Miyan Sahab Qibla{" "}
                <span className="font-semibold text-[#C26D2D]">(Maddazillahul Aali)</span>
              </h3>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Custodian of Khanqah Huzoor Shaikh Ul Alam (R.A.), Rudauli Shareef, Ayodhya, Uttar
                Pradesh, India.
              </p>

              <div className="pt-1">
                <Link
                  to="/lineage?tab=sajjadgaan"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-orange-600 hover:to-amber-600"
                >
                  <span>View Sajjadgaan Lineage →</span>
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Part B — Three Lineage Redirect Cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {LINEAGE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                to={card.to}
                className="group flex flex-col justify-between gap-4 rounded-3xl border border-white/70 bg-white/65 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:bg-white/85 hover:shadow-[0_14px_38px_rgba(15,23,42,0.09)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100/80 text-orange-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600" />
                  </div>

                  <p className="text-xs font-semibold text-[#C26D2D]">{card.meta}</p>

                  <h3 className="font-display text-lg font-extrabold leading-snug text-[#111827]">
                    {card.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600">{card.subtext}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
