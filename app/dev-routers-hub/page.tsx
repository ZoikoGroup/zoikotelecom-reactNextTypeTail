import {
  RoutersHero,
  WhoDoesWhatEquipmentSection,
  WhatDoesYourLineNeedSection,
  PlacementMeshAndWifiNamesSection,
  GettingConnectedSection,
  KeepYourNetworkSecureSection,
  BoughtLoanedOrIncludedSection,
  RoutersClosingSections,
  TheRightKitForYourLineCta,
} from "./components";

export default function DevRoutersHubPage() {
  return (
    <main>
      <RoutersHero />
      <WhoDoesWhatEquipmentSection />
      <WhatDoesYourLineNeedSection />
      <PlacementMeshAndWifiNamesSection />
      <GettingConnectedSection />
      <KeepYourNetworkSecureSection />
      <BoughtLoanedOrIncludedSection />
      <RoutersClosingSections />
      <TheRightKitForYourLineCta />
    </main>
  );
}
