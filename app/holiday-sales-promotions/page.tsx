import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Telecom Offer: Save 25% for 6 Months | Zoiko Telecom",
  description:
    "Enjoy 25% off your first 6 months with Zoiko Telecom UK. Explore telecom services and discover introductory savings on your selected plan.",
};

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
