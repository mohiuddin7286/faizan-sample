import { useMemo, useState } from "react";
import { Search, Sparkles, X } from "lucide-react";
import { LineageNode } from "../../data/lineage";

interface LineageTreeViewProps {
  title: string;
  subtitle: string;
  nodes: LineageNode[];
}

export default function LineageTreeView({ title, subtitle, nodes }: LineageTreeViewProps) {
  const [query, setQuery] = useState("");

  const filteredNodes = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return nodes;
    return nodes.filter(
      (node) =>
        node.name.toLowerCase().includes(trimmed) ||
        node.milestone?.toLowerCase().includes(trimmed) ||
        String(node.order).padStart(2, "0").includes(trimmed)
    );
  }, [nodes, query]);

  return (
    <section className="glass-card p-6 sm:p-8 space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-5 md:flex-row md:items-end">
        <div>
          <p className="font-script text-xl font-semibold text-[#C26D2D]">{subtitle}</p>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#111827]">
            {title}
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-500">
            Showing {filteredNodes.length} of {nodes.length} blessed links
          </p>
        </div>

        <div className="glass-pill flex w-full items-center gap-2 px-4 py-2 md:w-80">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, title, or number..."
            aria-label={`Search ${title}`}
            className="w-full bg-transparent text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="rounded-full p-0.5 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {filteredNodes.length === 0 ? (
        <div className="rounded-2xl border border-white/80 bg-white/60 p-8 text-center text-sm text-slate-600">
          No entries matched &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="relative pl-4 sm:pl-6">
          {/* Vertical gradient connector */}
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-[31px] w-0.5 bg-gradient-to-b from-amber-400/60 via-orange-400/40 to-indigo-400/30 sm:left-[39px]"
          />

          <ol className="space-y-4">
            {filteredNodes.map((node) => {
              const formattedOrder = String(node.order).padStart(2, "0");
              const isMilestone = Boolean(node.milestone);

              return (
                <li key={node.order} className="relative flex items-start gap-4 sm:gap-5">
                  <div
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold shadow-sm transition sm:h-9 sm:w-9 ${
                      isMilestone
                        ? "border-amber-300 bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-orange-200/70"
                        : "border-white/90 bg-white/90 text-[#111827]"
                    }`}
                  >
                    {formattedOrder}
                  </div>

                  <div
                    className={`flex-1 rounded-2xl border p-4 transition-all sm:px-5 sm:py-4 ${
                      isMilestone
                        ? "border-amber-200/90 bg-gradient-to-r from-white/85 via-amber-50/50 to-white/75 shadow-[0_8px_24px_rgba(217,119,6,0.08)]"
                        : "border-white/80 bg-white/65 hover:border-orange-200/80 hover:bg-white/85"
                    }`}
                  >
                    {node.milestone && (
                      <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 px-3 py-0.5 text-[11px] font-semibold text-[#C26D2D] border border-amber-200/80">
                        <Sparkles className="h-3 w-3 text-orange-600" />
                        <span>{node.milestone}</span>
                      </div>
                    )}
                    <p className="font-display text-sm font-bold leading-snug text-[#111827] sm:text-base">
                      {node.name}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </section>
  );
}
