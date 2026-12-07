import { Plus_Jakarta_Sans } from "next/font/google";
import "./zoiko-policies.css";
import PoliciesHero from "./PoliciesHero";
import PolicyFinder from "./PolicyFinder";
import ReadingCardSection from "./ReadingCardSection";
import MixUpSection from "./MixUpSection";
import ProcessSection from "./ProcessSection";
import SupportCardsSection from "./SupportCardsSection";
import PoliciesFaqSection from "./PoliciesFaqSection";
import MoreHelpSection from "./MoreHelpSection";
import PoliciesCta from "./PoliciesCta";
import { Icon } from "./icons";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--zp-font" });

export default function ZoikoPolicies() {
  return (
    <main className={`zp ${font.variable}`}>
      <PoliciesHero />
      <div className="w">
        <p className="note banner" role="note">
          <Icon name="info" size={16} />
          <span>
            <b>This page is a guide to our policies, not a legal agreement.</b> Each card links to the policy’s own
            page, which is the version that applies. Review dates are only shown once they’ve been confirmed.
          </span>
        </p>
      </div>
      <PolicyFinder />
      <ReadingCardSection />
      <MixUpSection />
      <ProcessSection />
      <SupportCardsSection />
      <PoliciesFaqSection />
      <MoreHelpSection />
      <PoliciesCta />
    </main>
  );
}
