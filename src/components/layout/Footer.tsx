import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 px-4 pb-10">
      <div className="mx-auto max-w-6xl glass-card p-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-3.5">
            <img
              src="/images/logo.jpg"
              alt="Faizan E Shaykh Ul Alam Logo"
              className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-orange-200/80 shadow-sm"
            />
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#111827]">
                Faizan E Shaykh Ul Alam
              </h3>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-600">
                Digital archive dedicated to Hazrat Makhdoom Shaykh Ahmad Abdul Haq Rudaulvi
                (R.A.) and the Chishti Sabiri spiritual heritage of Rudauli Shareef, Ayodhya.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <a
              href="https://www.instagram.com/faizaneshaykhulalam"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111827] transition hover:border-orange-300 hover:bg-white"
            >
              <Instagram className="h-4 w-4 text-orange-600" />
              <span>Follow on Instagram</span>
              <span className="text-slate-500 font-normal">@faizaneshaykhulalam</span>
            </a>

            <nav className="flex flex-wrap gap-5 text-xs font-medium text-slate-600">
              <Link to="/saints" className="hover:text-orange-600">Silsila</Link>
              <Link to="/lineage" className="hover:text-orange-600">Lineage</Link>
              <Link to="/series" className="hover:text-orange-600">Series</Link>
              <Link to="/poetry" className="hover:text-orange-600">Kalaam</Link>
              <Link to="/places" className="hover:text-orange-600">Rudauli Shareef</Link>
              <Link to="/urs" className="hover:text-orange-600">Urs Calendar</Link>
              <Link to="/glossary" className="hover:text-orange-600">Glossary</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
