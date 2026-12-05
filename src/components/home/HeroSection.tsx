import { Link } from "react-router-dom";
import { MapPin, ArrowRight, BookOpen } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative px-4 pt-8 pb-12">
      <div className="relative mx-auto max-w-6xl overflow-hidden glass-card p-8 sm:p-14">
        {/* Architectural backdrop of Bab-e-Sabiri / Rudauli Shareef */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src="/images/rudauli-gate-cover.png"
            alt=""
            className="h-full w-full object-cover object-bottom opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/90 via-[#FDFBF7]/60 to-[#FDFBF7]/20" />
        </div>

        {/* Subtle ambient peach & sky glows inside card */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FFD6A5]/45 blur-3xl" />
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#DBEAFE]/60 blur-3xl" />

        {/* Cursive floating poetic accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-8 top-10 hidden -rotate-12 select-none font-script text-3xl font-bold text-[#C26D2D]/80 drop-shadow-sm md:block"
        >
          Tasawwuf
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-10 top-12 hidden rotate-12 select-none font-script text-3xl font-bold text-[#C26D2D]/80 drop-shadow-sm md:block"
        >
          Ilm
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-12 bottom-10 hidden -rotate-6 select-none font-script text-3xl font-bold text-[#C26D2D]/80 drop-shadow-sm md:block"
        >
          Khidmat
        </span>

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Elevated glass-framed circular logo */}
          <div className="mb-5 rounded-full border border-white/90 bg-white/85 p-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.1)] backdrop-blur-xl">
            <img
              src="/images/logo.jpg"
              alt="Faizan E Shaykh Ul Alam Official Seal"
              className="h-20 w-20 rounded-full object-cover sm:h-24 sm:w-24"
            />
          </div>

          <div className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium text-slate-700">
            <MapPin className="h-3.5 w-3.5 text-orange-600" />
            <span>Rudauli Shareef, Ayodhya • Silsila-e-Chishtiya Sabiriya</span>
          </div>

          <p className="mt-5 font-script text-3xl font-bold text-[#C26D2D] drop-shadow-sm sm:text-4xl">
            Haq, Haq, Haq — A Legacy of Truth &amp; Service
          </p>

          <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl">
            Hazrat Makhdoom Shaykh{" "}
            <span className="bg-gradient-to-r from-orange-500 via-amber-600 to-indigo-700 bg-clip-text text-transparent">
              Ahmad Abdul Haq
            </span>{" "}
            Rudaulvi
          </h1>

          <p className="mt-5 max-w-2xl rounded-2xl bg-white/45 px-4 py-2 text-base font-medium leading-relaxed text-slate-700 backdrop-blur-sm sm:text-lg">
            Explore the teachings, Chishti Sabiri lineage, scholarly series, Kalaam, sacred
            places, and Urs traditions of Shaykh-ul-Alam (737–837 AH), the spiritual beacon of
            Rudauli Shareef.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/series"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:from-orange-600 hover:to-amber-600"
            >
              <BookOpen className="h-4 w-4" />
              <span>Explore Launched Series</span>
            </Link>
            <Link
              to="/saints"
              className="glass-pill inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#111827] transition hover:bg-white"
            >
              <span>Explore Silsila</span>
              <ArrowRight className="h-4 w-4 text-orange-600" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
