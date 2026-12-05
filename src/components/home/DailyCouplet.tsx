import { poetryData } from "../../data/poetry";
import VerseCard from "../poetry/VerseCard";

export default function DailyCouplet() {
  const featured = poetryData[0];

  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5">
          <p className="font-script text-xl font-semibold text-[#C26D2D]">Sher of the Day</p>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#111827]">
            Daily Reflection
          </h2>
        </div>
        <VerseCard verse={featured} />
      </div>
    </section>
  );
}
