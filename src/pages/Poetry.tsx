import { useState } from "react";
import { poetryData } from "../data/poetry";
import VerseCard from "../components/poetry/VerseCard";

const FORMS = ["All", "Manqabat", "Kalaam", "Couplet"] as const;

export default function Poetry() {
  const [filter, setFilter] = useState<(typeof FORMS)[number]>("All");

  const filtered =
    filter === "All" ? poetryData : poetryData.filter((v) => v.form === filter);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-script text-xl font-semibold text-[#C26D2D]">Multi-Script Archive</p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
            Kalaam &amp; Manqabat
          </h1>
        </div>

        <div className="glass-pill inline-flex gap-1 self-start p-1">
          {FORMS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                filter === f
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-[#111827]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((verse) => (
          <VerseCard key={verse.id} verse={verse} />
        ))}
      </div>
    </main>
  );
}
