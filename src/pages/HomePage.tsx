import { Hero } from "../components/home/Hero";
import { HelpGrid } from "../components/home/HelpGrid";
import { WhyWeExist } from "../components/home/WhyWeExist";
import { ServicesPreview } from "../components/home/ServicesPreview";
import { Goals } from "../components/home/Goals";
import { HowWeWork } from "../components/home/HowWeWork";
import { Partners, TeamStrip } from "../components/home/TeamAndPartners";
import { LatestStories, WhereWeWork } from "../components/home/LatestStories";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HelpGrid />
      <WhyWeExist />
      <ServicesPreview />
      <Goals />
      <HowWeWork />
      <TeamStrip />
      <Partners />
      <LatestStories />
      <WhereWeWork />
    </>
  );
}
