import { Inter, Poppins } from "next/font/google";
import "./esg-policy.css";
import EsgHero from "./EsgHero";
import StatusStrip from "./StatusStrip";
import ClaimKindsSection from "./ClaimKindsSection";
import ClaimExplorer from "./ClaimExplorer";
import AreasSection from "./AreasSection";
import EmissionsSection from "./EmissionsSection";
import OversightSection from "./OversightSection";
import ConcernsSection from "./ConcernsSection";
import EsgFaqSection from "./EsgFaqSection";
import RelatedPoliciesSection from "./RelatedPoliciesSection";
import EsgCta from "./EsgCta";

const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--esg-font" });
const head = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], style: ["normal", "italic"], variable: "--esg-head" });

export default function EsgPolicy() {
  return (
    <main className={`esg ${body.variable} ${head.variable}`}>
      <EsgHero />
      <StatusStrip />
      <ClaimKindsSection />
      <ClaimExplorer />
      <AreasSection />
      <EmissionsSection />
      <OversightSection />
      <ConcernsSection />
      <EsgFaqSection />
      <RelatedPoliciesSection />
      <EsgCta />
    </main>
  );
}
