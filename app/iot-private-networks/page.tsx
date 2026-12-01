import {
  PrivateNetworksHero,
  Private5gIsntWifiOrAVpnSection,
  WhereAndWhySection,
  LicencesArentAutomaticSection,
  WhatAPrivateNetworkInvolvesSection,
  SafeguardsComeFirstSection,
  OperationsGovernanceStripSection,
  MoreIotAndConnectivitySection,
  PrivateNetworksFaqsSection,
  ExploreAPrivateNetworkForYourSiteCta,
} from "./components";

export default function IotPrivateNetworksPage() {
  return (
    <main>
      <PrivateNetworksHero />
      <Private5gIsntWifiOrAVpnSection />
      <WhereAndWhySection />
      <LicencesArentAutomaticSection />
      <WhatAPrivateNetworkInvolvesSection />
      <SafeguardsComeFirstSection />
      <OperationsGovernanceStripSection />
      <MoreIotAndConnectivitySection />
      <PrivateNetworksFaqsSection />
      <ExploreAPrivateNetworkForYourSiteCta />
    </main>
  );
}
