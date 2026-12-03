import {
  TechnologyPartnersHero,
  PartnershipTracksSection,
  CollaborationProcessSection,
  EvidenceLabelsSection,
  EnquiryChecklistSection,
  RouteComparisonSection,
  EnquiryBriefSection,
  SecurityIssueSection,
  TechnologyPartnersFaqSection,
  ExploreMorePartnerPagesSection,
  TechnologyPartnersCta,
} from "./components";

export default function PartnersTechnologyPartnersPage() {
  return (
    <main>
      <TechnologyPartnersHero />
      <PartnershipTracksSection />
      <CollaborationProcessSection />
      <EvidenceLabelsSection />
      <EnquiryChecklistSection />
      <RouteComparisonSection />
      <EnquiryBriefSection />
      <SecurityIssueSection />
      <TechnologyPartnersFaqSection />
      <ExploreMorePartnerPagesSection />
      <TechnologyPartnersCta />
    </main>
  );
}
