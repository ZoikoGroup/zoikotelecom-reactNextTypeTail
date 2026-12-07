import { Plus_Jakarta_Sans } from "next/font/google";
import "./help-centre.css";
import HelpCentreHero from "./HelpCentreHero";
import HelpSearch from "./HelpSearch";
import CategoriesSection from "./CategoriesSection";
import TroubleshootSection from "./TroubleshootSection";
import BillingHelpSection from "./BillingHelpSection";
import SigningInSection from "./SigningInSection";
import ServiceStatusSection from "./ServiceStatusSection";
import ComplaintsSection from "./ComplaintsSection";
import ExtraSupportSection from "./ExtraSupportSection";
import HelpCentreFaqSection from "./HelpCentreFaqSection";
import MoreHelpSection from "./MoreHelpSection";
import HelpCentreCta from "./HelpCentreCta";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--hc-font" });

export default function HelpCentre() {
  return (
    <main className={`hc ${font.variable}`}>
      <HelpCentreHero />
      <HelpSearch />
      <CategoriesSection />
      <TroubleshootSection />
      <BillingHelpSection />
      <SigningInSection />
      <ServiceStatusSection />
      <ComplaintsSection />
      <ExtraSupportSection />
      <HelpCentreFaqSection />
      <MoreHelpSection />
      <HelpCentreCta />
    </main>
  );
}
