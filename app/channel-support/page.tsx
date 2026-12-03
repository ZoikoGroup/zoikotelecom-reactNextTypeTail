import {
  ChannelSupportHero,
  WhatDoYouNeedHelpWithSection,
  PartnerChannelsCasesAndCaseFlowSections,
  UrgentDisruptionAndSafetySection,
  ChannelSupportClosingSections,
} from "./components";

export default function ChannelSupportPage() {
  return (
    <main>
      <ChannelSupportHero />
      <WhatDoYouNeedHelpWithSection />
      <PartnerChannelsCasesAndCaseFlowSections />
      <UrgentDisruptionAndSafetySection />
      <ChannelSupportClosingSections />
    </main>
  );
}
