import { Inter, Poppins } from "next/font/google";
import "./why-zoiko.css";
import WhyHero from "./WhyHero";
import BroadbandNote from "./BroadbandNote";
import FitSection from "./FitSection";
import ReasonsSection from "./ReasonsSection";
import FitExplorer from "./FitExplorer";
import ChecksSection from "./ChecksSection";
import HelpSection from "./HelpSection";
import StepsSection from "./StepsSection";
import FaqSection from "./FaqSection";
import MoreSection from "./MoreSection";
import WhyCta from "./WhyCta";

const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--awz-font" });
const head = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], style: ["normal", "italic"], variable: "--awz-head" });

export default function WhyZoiko() {
  return (
    <main className={`awz ${body.variable} ${head.variable}`}>
      <WhyHero />
      <BroadbandNote />
      <FitSection />
      <ReasonsSection />
      <FitExplorer />
      <ChecksSection />
      <HelpSection />
      <StepsSection />
      <FaqSection />
      <MoreSection />
      <WhyCta />
    </main>
  );
}
