import { MapPin } from "lucide-react";
import { placesData } from "../data/places";

export default function Places() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div>
        <p className="font-script text-xl font-semibold text-[#C26D2D]">Ziyarat Guide</p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
          Sacred Places
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {placesData.map((place) => (
          <div key={place.id} className="glass-card space-y-4 p-6">
            <div className="flex items-start gap-3">
              <span className="rounded-2xl bg-orange-100/80 p-2.5 text-orange-600">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-[#111827]">{place.name}</h2>
                <p className="mt-0.5 text-xs font-semibold text-[#C26D2D]">{place.location}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">{place.significance}</p>
            <div className="flex flex-wrap gap-2">
              {place.highlights.map((h) => (
                <span key={h} className="glass-pill px-3 py-1 text-xs font-medium text-slate-700">
                  {h}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
