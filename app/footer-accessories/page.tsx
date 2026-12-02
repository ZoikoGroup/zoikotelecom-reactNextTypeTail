import {
  AccessoriesThatFitHero,
  WhatYouCanAskUsAboutSection,
  WhatShouldYouCheckSection,
  SamePlugDifferentPowerSection,
  MahWhAndTravellingSection,
  CasesAndAudioCompatibilitySection,
  WhatAnAccessoryWillCostSection,
  DeliveryReturnsAndRecallsSection,
  AccessoriesClosingSections,
  FindAccessoriesThatFitCta,
} from "./components";
export default function AccessoriesPage() {
  return (
    <main>
      <AccessoriesThatFitHero />
      <WhatYouCanAskUsAboutSection />
      <WhatShouldYouCheckSection />
      <SamePlugDifferentPowerSection />
      <MahWhAndTravellingSection />
      <CasesAndAudioCompatibilitySection />
      <WhatAnAccessoryWillCostSection />
      <DeliveryReturnsAndRecallsSection />
      <AccessoriesClosingSections />
      <FindAccessoriesThatFitCta />
    </main>
  );
}
