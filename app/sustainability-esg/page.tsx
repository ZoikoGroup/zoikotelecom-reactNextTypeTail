import {
  EsgHero,
  EsgCommitmentsSection,
  EsgPillarsSection,
  EsgMetricsSection,
  EsgEmissionsSection,
  EsgGreenClaimsSection,
  EsgDevicesSection,
  EsgReportingSection,
  EsgSourcesSection,
  EsgFaqSection,
  EsgRelatedPagesSection,
  EsgHoldUsCta,
} from "./components";

export default function SustainabilityEsgPage() {
  return (
    <main className="flex w-full flex-col items-center bg-white pb-[96px]">
      <EsgHero />
      <EsgCommitmentsSection />
      <EsgPillarsSection />
      <EsgMetricsSection />
      <EsgEmissionsSection />
      <EsgGreenClaimsSection />
      <EsgDevicesSection />
      <EsgReportingSection />
      <EsgSourcesSection />
      <EsgFaqSection />
      <EsgRelatedPagesSection />
      <EsgHoldUsCta />
    </main>
  );
}
