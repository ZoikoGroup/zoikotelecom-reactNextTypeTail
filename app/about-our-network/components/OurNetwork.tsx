import { Inter, Poppins } from "next/font/google";
import "./our-network.css";
import NetworkHero from "./NetworkHero";
import LayersSection from "./LayersSection";
import ServicesSection from "./ServicesSection";
import CoverageSection from "./CoverageSection";
import HelpSection from "./HelpSection";
import BusinessSection from "./BusinessSection";
import ClaimsSection from "./ClaimsSection";
import FaqSection from "./FaqSection";
import MoreSection from "./MoreSection";
import NetworkCta from "./NetworkCta";

const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--aon-font" });
const head = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], style: ["normal", "italic"], variable: "--aon-head" });

export default function OurNetwork() {
  return (
    <main className={`aon ${body.variable} ${head.variable}`}>
      <NetworkHero />
      <LayersSection />
      <ServicesSection />
      <CoverageSection />
      <HelpSection />
      <BusinessSection />
      <ClaimsSection />
      <FaqSection />
      <MoreSection />
      <NetworkCta />
    </main>
  );
}
