import { useState } from "react";
import { Search } from "lucide-react";
import { glossaryData } from "../data/glossary";

export default function Glossary() {
  const [query, setQuery] = useState("");

  const items = glossaryData.filter(
    (g) =>
      g.term.toLowerCase().includes(query.toLowerCase()) ||
      g.meaning.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-script text-xl font-semibold text-[#C26D2D]">Tasawwuf Lexicon</p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827]">
            Sufi Glossary
          </h1>
        </div>

        <div className="glass-pill flex w-full items-center gap-2 px-4 py-2 sm:w-72">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term..."
            aria-label="Search glossary terms"
            className="w-full bg-transparent text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.term} className="glass-card-hover space-y-2 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#111827]">{item.term}</h2>
              <span className="font-urdu text-lg text-[#C26D2D]">{item.urdu}</span>
            </div>
            <p className="text-sm text-slate-700">{item.meaning}</p>
            <p className="border-t border-slate-200/70 pt-2 text-xs text-slate-500">
              {item.context}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
