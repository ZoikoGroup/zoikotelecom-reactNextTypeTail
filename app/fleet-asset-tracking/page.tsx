import type { Metadata } from "next";
import {
  FleetTrackingHero,
  FivePartsSection,
  AssetTypesSection,
  ScopeStepsSection,
  PrivacyFirstSection,
  HonestDataSection,
  PlannedFeaturesSection,
  MoreIotSection,
  FleetTrackingFaqSection,
  FleetTrackingCta,
} from "./components";

export const metadata: Metadata = {
  title: "Fleet & Asset Tracking | Zoiko Telecom",
  description:
    "Explore what it takes to track vehicles, trailers, tools and equipment — the hardware, positioning, connectivity and privacy checks — before you decide.",
};

export default function FleetAssetTrackingPage() {
  return (
    <main>
      <FleetTrackingHero />
      <FivePartsSection />
      <AssetTypesSection />
      <ScopeStepsSection />
      <PrivacyFirstSection />
      <HonestDataSection />
      <PlannedFeaturesSection />
      <MoreIotSection />
      <FleetTrackingFaqSection />
      <FleetTrackingCta />
    </main>
  );
}
