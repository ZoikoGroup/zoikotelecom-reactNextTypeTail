import { Inter, Poppins } from "next/font/google";
import "./accessibility.css";
import { ReadingPrefsRoot } from "./ReadingPrefs";
import AccessibilityHero from "./AccessibilityHero";
import StatusSection from "./StatusSection";
import ReadingOptionsSection from "./ReadingOptionsSection";
import PrinciplesSection from "./PrinciplesSection";
import KnownIssuesSection from "./KnownIssuesSection";
import GetHelpSection from "./GetHelpSection";
import ComplaintsInfoSection from "./ComplaintsInfoSection";
import UpdatesSection from "./UpdatesSection";
import AccessibilityFaqSection from "./AccessibilityFaqSection";
import MoreHelpSection from "./MoreHelpSection";
import AccessibilityCta from "./AccessibilityCta";

const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--ac-font" });
const head = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], style: ["normal", "italic"], variable: "--ac-head" });

export default function AccessibilityPage() {
  return (
    <ReadingPrefsRoot className={`ac ${body.variable} ${head.variable}`}>
      <AccessibilityHero />
      <StatusSection />
      <ReadingOptionsSection />
      <PrinciplesSection />
      <KnownIssuesSection />
      <GetHelpSection />
      <ComplaintsInfoSection />
      <UpdatesSection />
      <AccessibilityFaqSection />
      <MoreHelpSection />
      <AccessibilityCta />
    </ReadingPrefsRoot>
  );
}
