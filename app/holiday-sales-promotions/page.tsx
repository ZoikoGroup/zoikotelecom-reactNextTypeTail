import {
  HolidayHeroAndOffer,
  KeyDatesSection,
  BroadbandDealsSection,
  EsimPlansSection,
  WhatsCoveredSection,
  SavingCalculatorSection,
  HowItWorksSection,
  WhoCanAndQuoteFormSection,
  NotABusinessSection,
  OfferTermsSection,
  OfferFaqsSection,
  HolidayBottomCta,
} from "./components";

export default function HolidaySalesPromotionsPage() {
  return (
    <main>
      <HolidayHeroAndOffer />
      <KeyDatesSection />
      <BroadbandDealsSection />
      <EsimPlansSection />
      <WhatsCoveredSection />
      <SavingCalculatorSection />
      <HowItWorksSection />
      <WhoCanAndQuoteFormSection />
      <NotABusinessSection />
      <OfferTermsSection />
      <OfferFaqsSection />
      <HolidayBottomCta />
    </main>
  );
}
