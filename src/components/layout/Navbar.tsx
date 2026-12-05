import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, BookOpen } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/saints", label: "Saints" },
  { to: "/lineage", label: "Lineage" },
  { to: "/series", label: "Series" },
  { to: "/poetry", label: "Kalaam" },
  { to: "/places", label: "Sacred Places" },
  { to: "/urs", label: "Urs" },
  { to: "/glossary", label: "Glossary" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-white/80 bg-white/75 px-4 py-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 pl-1">
          <img
            src="/images/logo.jpg"
            alt="Faizan E Shaykh Ul Alam Emblem"
            className="h-9 w-9 rounded-full object-cover ring-2 ring-orange-200/80 shadow-sm"
          />
          <div className="leading-tight">
            <p className="font-display text-sm font-extrabold tracking-tight text-[#111827] sm:text-base">
              Faizan E Shaykh Ul Alam
            </p>
            <p className="text-[10px] font-medium uppercase tracking-widest text-[#C26D2D]">
              Rudauli Shareef
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                pathname === l.to
                  ? "font-semibold text-orange-600"
                  : "text-slate-600 hover:text-[#111827]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <LanguageSwitcher />
          <Link
            to="/series"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:from-orange-600 hover:to-amber-600"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Series</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-full p-2 text-slate-700 hover:bg-slate-100/80 lg:hidden"
          aria-label="Toggle Menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl glass-card p-5 space-y-4 lg:hidden">
          <div className="flex flex-col gap-2.5">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-1.5 text-sm font-medium ${
                  pathname === l.to
                    ? "bg-orange-50 font-semibold text-orange-600"
                    : "text-slate-700 hover:bg-slate-100/70"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3">
            <LanguageSwitcher />
            <Link
              to="/series"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Explore Series</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
