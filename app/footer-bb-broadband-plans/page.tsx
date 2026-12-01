import {
  BroadbandPlansHero,
  HowItWorksSteps,
  WhatEveryOfferWillShowSection,
  HowTheConnectionReachesYouSection,
  SwitchingAndInstallationSection,
  BroadbandPlansFaqsSection,
  StartWithYourAddressCta,
} from "./components";

export default function FooterBBBroadbandPlansPage() {
  return (
    <main>
      <BroadbandPlansHero />
      <HowItWorksSteps />
      <WhatEveryOfferWillShowSection />
      <HowTheConnectionReachesYouSection />
      <SwitchingAndInstallationSection />
      <BroadbandPlansFaqsSection />
      <StartWithYourAddressCta />
    </main>
  );
}
