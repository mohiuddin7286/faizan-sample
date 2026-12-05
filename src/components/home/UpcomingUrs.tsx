import { Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { ursData } from "../../data/urs";

export default function UpcomingUrs() {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-script text-xl font-semibold text-[#C26D2D]">Hijri Calendar</p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#111827]">
              Sacred Urs Gatherings
            </h2>
          </div>
          <Link to="/urs" className="text-xs font-semibold text-orange-600 hover:underline">
            Full calendar →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ursData.map((item) => (
            <div key={item.id} className="glass-card-hover space-y-2.5 p-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600">
                <Calendar className="h-3.5 w-3.5" />
                <span>{item.hijriDate}</span>
              </div>
              <h3 className="text-sm font-bold leading-snug text-[#111827]">{item.saint}</h3>
              <p className="text-xs text-slate-500">{item.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
