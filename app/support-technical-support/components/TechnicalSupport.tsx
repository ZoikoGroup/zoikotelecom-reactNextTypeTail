import { Plus_Jakarta_Sans } from "next/font/google";
import "./technical-support.css";
import TechSupportHero from "./TechSupportHero";
import ServiceTroubleshooter from "./ServiceTroubleshooter";
import WhenToStopSection from "./WhenToStopSection";
import BusinessShareSection from "./BusinessShareSection";
import TechSupportFaqSection from "./TechSupportFaqSection";
import MoreHelpSection from "./MoreHelpSection";
import TechSupportCta from "./TechSupportCta";
import { Icon } from "./icons";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--tsp-font" });

export default function TechnicalSupport() {
  return (
    <main className={`tsp ${font.variable}`}>
      <TechSupportHero />
      <div className="w">
        <p className="note banner" role="note">
          <Icon name="info" size={16} />
          <span>
            There’s no live fault check on this page yet. If a service you rely on for safety isn’t working, contact us
            straight away — and in an emergency, call 999.
          </span>
        </p>
      </div>
      <ServiceTroubleshooter />
      <WhenToStopSection />
      <BusinessShareSection />
      <TechSupportFaqSection />
      <MoreHelpSection />
      <TechSupportCta />
    </main>
  );
}
