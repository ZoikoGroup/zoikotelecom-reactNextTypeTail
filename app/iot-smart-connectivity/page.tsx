import {
  SmartConnectivityHero,
  OneSizeDoesntFitEverySiteSection,
  ThreeKindsOfSettingSection,
  SixAreasWellReviewSection,
  BuiltInBoundariesAndDeviceStatesSection,
  MoreIotAndConnectivitySimPrivateUseCasesSection,
  SmartConnectivityFaqsSection,
  LetsMapYourConnectedDevicesCta,
} from "./components";

export default function SmartConnectivityPage() {
  return (
    <main>
      <SmartConnectivityHero />
      <OneSizeDoesntFitEverySiteSection />
      <ThreeKindsOfSettingSection />
      <SixAreasWellReviewSection />
      <BuiltInBoundariesAndDeviceStatesSection />
      <MoreIotAndConnectivitySimPrivateUseCasesSection />
      <SmartConnectivityFaqsSection />
      <LetsMapYourConnectedDevicesCta />
    </main>
  );
}
