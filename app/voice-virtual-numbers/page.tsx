import {
  VirtualNumbersHeroSection,
  NumberTypes,
  WhatANumberCanDoSection,
  SearchByTypeAndAreaSection,
  MovingANumberToUsSection,
  WhereYourCallsGoSection,
  WhatAQuoteWillCoverSection,
  MoreLandlinesAndVoiceVirtualSection,
  VirtualNumbersFaqsSection,
  FindTheRightNumberForYourBusinessCta,
} from "./components";

export default function VoiceVirtualNumbersPage() {
  return (
    <main>
      <VirtualNumbersHeroSection />
      <NumberTypes />
      <WhatANumberCanDoSection />
      <SearchByTypeAndAreaSection />
      <MovingANumberToUsSection />
      <WhereYourCallsGoSection />
      <WhatAQuoteWillCoverSection />
      <MoreLandlinesAndVoiceVirtualSection />
      <VirtualNumbersFaqsSection />
      <FindTheRightNumberForYourBusinessCta />
    </main>
  );
}
