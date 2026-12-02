import {
  MobilePhonesHero,
  ChooseYourPathSection,
  HandsetDealOrSimOnlySection,
  WillItWorkSection,
  WhatBrowsingWillLookLikeSection,
  TradeInFinanceAndDeliverySection,
  AccessibilityAndSupportSection,
  AskAboutAPhoneSection,
  MobilePhonesFaqsSection,
  KeepExploringPhonesSection,
  FindTheRightPhoneCta,
} from "./components";

export default function MobilePhonesPage() {
  return (
    <main>
      <MobilePhonesHero />
      <ChooseYourPathSection />
      <HandsetDealOrSimOnlySection />
      <WillItWorkSection />
      <WhatBrowsingWillLookLikeSection />
      <TradeInFinanceAndDeliverySection />
      <AccessibilityAndSupportSection />
      <AskAboutAPhoneSection />
      <MobilePhonesFaqsSection />
      <KeepExploringPhonesSection />
      <FindTheRightPhoneCta />
    </main>
  );
}
