import { Inter, Poppins } from "next/font/google";
import "./modern-slavery-policy.css";
import MsHero from "./MsHero";
import SectionNav from "./SectionNav";
import OverviewSection from "./OverviewSection";
import CommitmentsSection from "./CommitmentsSection";
import SupplyChainSection from "./SupplyChainSection";
import DueDiligenceSection from "./DueDiligenceSection";
import ProgressSection from "./ProgressSection";
import ConcernSection from "./ConcernSection";
import StatementsSection from "./StatementsSection";
import ReviewSection from "./ReviewSection";
import MsFaqSection from "./MsFaqSection";
import RelatedPoliciesSection from "./RelatedPoliciesSection";
import MsCta from "./MsCta";

const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--ms-font" });
const head = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], style: ["normal", "italic"], variable: "--ms-head" });

export default function ModernSlaveryPolicy() {
  return (
    <main className={`ms ${body.variable} ${head.variable}`}>
      <MsHero />
      <SectionNav />
      <OverviewSection />
      <CommitmentsSection />
      <SupplyChainSection />
      <DueDiligenceSection />
      <ProgressSection />
      <ConcernSection />
      <StatementsSection />
      <ReviewSection />
      <MsFaqSection />
      <RelatedPoliciesSection />
      <MsCta />
    </main>
  );
}
