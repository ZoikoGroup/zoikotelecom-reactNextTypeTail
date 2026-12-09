import { Inter, Poppins } from "next/font/google";
import "./press-releases.css";
import PressHero from "./PressHero";
import StatusNotice from "./StatusNotice";
import ArchiveSection from "./ArchiveSection";
import IncludesSection from "./IncludesSection";
import AssetsSection from "./AssetsSection";
import RulesSection from "./RulesSection";
import ApprovalSection from "./ApprovalSection";
import MediaSection from "./MediaSection";
import PressFaqSection from "./PressFaqSection";
import KeepReadingSection from "./KeepReadingSection";
import PressCta from "./PressCta";

const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--prs-font" });
const head = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], style: ["normal", "italic"], variable: "--prs-head" });

export default function PressReleases() {
  return (
    <main className={`prs ${body.variable} ${head.variable}`}>
      <PressHero />
      <StatusNotice />
      <ArchiveSection />
      <IncludesSection />
      <AssetsSection />
      <RulesSection />
      <ApprovalSection />
      <MediaSection />
      <PressFaqSection />
      <KeepReadingSection />
      <PressCta />
    </main>
  );
}
