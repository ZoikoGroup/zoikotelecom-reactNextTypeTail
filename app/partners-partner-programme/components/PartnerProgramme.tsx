import { Plus_Jakarta_Sans } from "next/font/google";
import "./partner-programme.css";
import { Icon } from "./icons";
import PartnerProgrammeHero from "./PartnerProgrammeHero";
import PartnerModelsSection from "./PartnerModelsSection";
import AudienceResponsibilitiesSection from "./AudienceResponsibilitiesSection";
import ServicesSection from "./ServicesSection";
import BenefitsSection from "./BenefitsSection";
import EnrolmentSection from "./EnrolmentSection";
import ReadinessSection from "./ReadinessSection";
import PartnerFaqSection from "./PartnerFaqSection";
import ExploreProgrammeSection from "./ExploreProgrammeSection";
import PartnerProgrammeCta from "./PartnerProgrammeCta";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--pp-font" });

export default function PartnerProgramme() {
  return (
    <main className={`pp ${font.variable}`}>
      <PartnerProgrammeHero />
      <div className="nb">
        <div className="note">
          <Icon name="info" size={16} /> <span>This page explains the programme. It isn’t an application — when you’re ready, apply on the Become a Partner
          page. Applying starts a review; it isn’t approval or an agreement.</span>
        </div>
      </div>
      <PartnerModelsSection />
      <AudienceResponsibilitiesSection />
      <ServicesSection />
      <BenefitsSection />
      <EnrolmentSection />
      <ReadinessSection />
      <PartnerFaqSection />
      <ExploreProgrammeSection />
      <PartnerProgrammeCta />
    </main>
  );
}
