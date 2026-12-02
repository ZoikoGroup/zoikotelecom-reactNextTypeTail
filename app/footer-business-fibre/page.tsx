import {
  BusinessFibreHero,
  ChooseYourPathSection,
  SharedFibreOrDedicatedAccessSection,
  AdvertisedEstimatedOrCommittedSection,
  CheckABusinessSiteSection,
  FourClearStepsSection,
  WhatAQuoteWillShowSection,
  ServiceSupportTerms,
  ProtectionsAndInstallationSection,
  BusinessFibreFaqsSection,
  KeepExploringSection,
  ConnectYourWorkplaceCta,
} from "./components";
export default function FooterBusinessFibrePage() {
  return (
    <main>
      <BusinessFibreHero />
      <ChooseYourPathSection />
      <SharedFibreOrDedicatedAccessSection />
      <AdvertisedEstimatedOrCommittedSection />
      <CheckABusinessSiteSection />
      <FourClearStepsSection />
      <WhatAQuoteWillShowSection />
      <ServiceSupportTerms />
      <ProtectionsAndInstallationSection />
      <BusinessFibreFaqsSection />
      <KeepExploringSection />
      <ConnectYourWorkplaceCta />
    </main>
  );
}
