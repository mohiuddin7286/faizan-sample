import { Calendar } from "lucide-react";
import { ursData } from "../data/urs";

export default function UrsCalendar() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div>
        <p className="font-script text-xl font-semibold text-[#C26D2D]">Annual Commemorations</p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
          Urs Calendar
        </h1>
      </div>

      <div className="space-y-4">
        {ursData.map((u) => (
          <div
            key={u.id}
            className="glass-card flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center"
          >
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-orange-600">
                <Calendar className="h-4 w-4" />
                <span>{u.hijriDate}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#111827]">{u.saint}</h2>
              <p className="text-xs font-medium text-slate-500">{u.location}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {u.rituals.map((r) => (
                <span key={r} className="glass-pill px-3 py-1 text-xs font-medium text-slate-700">
                  {r}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
