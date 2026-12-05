import HeroSection from "../components/home/HeroSection";
import LineageSpotlight from "../components/home/LineageSpotlight";
import DailyCouplet from "../components/home/DailyCouplet";
import FeaturedSeries from "../components/home/FeaturedSeries";
import FeaturedSaints from "../components/home/FeaturedSaints";
import UpcomingUrs from "../components/home/UpcomingUrs";
import PressSection from "../components/home/PressSection";

export default function Index() {
  return (
    <main>
      <HeroSection />
      <LineageSpotlight />
      <FeaturedSeries />
      <DailyCouplet />
      <FeaturedSaints />
      <PressSection />
      <UpcomingUrs />
    </main>
  );
}
