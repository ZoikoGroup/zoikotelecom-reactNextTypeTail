import {
  BroadbandHero,
  WhatCouldYourHomeNeedSection,
  ComparingConnectionsSection,
  AdvertisedEstimatedOrGuaranteedSection,
  BeforeYouChooseSection,
  HomeBroadbandFaqsSection,
  FindBroadbandThatFitsYourHomeCta,
} from "./components";

export default function FooterHomeBroadbandPage() {
  return (
    <main>
      <BroadbandHero />
      <WhatCouldYourHomeNeedSection />
      <ComparingConnectionsSection />
      <AdvertisedEstimatedOrGuaranteedSection />
      <BeforeYouChooseSection />
      <HomeBroadbandFaqsSection />
      <FindBroadbandThatFitsYourHomeCta />
    </main>
  );
}
