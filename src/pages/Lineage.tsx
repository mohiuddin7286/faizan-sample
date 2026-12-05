import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { GitBranch, Users, Crown } from "lucide-react";
import { genealogicalTree, sajjadgaanTree, spiritualTree } from "../data/lineage";
import LineageTreeView from "../components/lineage/LineageTreeView";
import SajjadaNasheenCard from "../components/lineage/SajjadaNasheenCard";

type LineageTab = "spiritual" | "genealogical" | "sajjadgaan";

const VALID_TABS: LineageTab[] = ["spiritual", "genealogical", "sajjadgaan"];

const TABS: {
  id: LineageTab;
  label: string;
  sublabel: string;
  countLabel: string;
  icon: typeof GitBranch;
}[] = [
  {
    id: "spiritual",
    label: "Spiritual Tree",
    sublabel: "Shajra-e-Tareeqat",
    countLabel: "23 Links",
    icon: GitBranch,
  },
  {
    id: "genealogical",
    label: "Genealogical Tree",
    sublabel: "Shajra-e-Nasab",
    countLabel: "23 Links",
    icon: Users,
  },
  {
    id: "sajjadgaan",
    label: "Custodians",
    sublabel: "Sajjadgaan",
    countLabel: "19 Links",
    icon: Crown,
  },
];

export default function Lineage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab") as LineageTab | null;
  const activeTab: LineageTab =
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : "spiritual";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleTabChange = (nextTab: LineageTab) => {
    setSearchParams({ tab: nextTab });
  };

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div className="space-y-2">
        <p className="font-script text-xl font-semibold text-[#C26D2D]">
          Shajra-e-Tareeqat • Shajra-e-Nasab • Sajjadgaan
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
          Lineage &amp; Custodians
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
          The unbroken Chishti Sabiri spiritual chain, Farooqi ancestral lineage, and sacred
          custodianship of Khanqah Huzoor Shaikh Ul Alam (R.A.), Rudauli Shareef.
        </p>
      </div>

      {/* Glass pill tab switcher */}
      <div role="tablist" aria-label="Lineage trees" className="flex flex-wrap gap-3">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-left transition-all ${
                isActive
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md"
                  : "glass-pill text-slate-700 hover:bg-white hover:text-[#111827]"
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-orange-600"}`} />
              <div className="leading-tight">
                <span className="block text-xs font-bold sm:text-sm">
                  {tab.label} ({tab.sublabel})
                </span>
                <span
                  className={`block text-[10px] font-medium ${
                    isActive ? "text-white/90" : "text-[#C26D2D]"
                  }`}
                >
                  {tab.countLabel}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {activeTab === "spiritual" && (
        <LineageTreeView
          title="Spiritual Tree (Shajra-e-Tareeqat)"
          subtitle="Silsila-e-Chishtiya Sabiriya"
          nodes={spiritualTree}
        />
      )}

      {activeTab === "genealogical" && (
        <LineageTreeView
          title="Genealogical Tree (Shajra-e-Nasab)"
          subtitle="Farooqi Lineage of Huzoor Sheikh-ul-Alam"
          nodes={genealogicalTree}
        />
      )}

      {activeTab === "sajjadgaan" && (
        <div className="space-y-8">
          <SajjadaNasheenCard />
          <LineageTreeView
            title="Custodians Tree (Sajjadgaan)"
            subtitle="Sajjada Nasheen of Khanqah Huzoor Shaikh Ul Alam"
            nodes={sajjadgaanTree}
          />
        </div>
      )}
    </main>
  );
}
