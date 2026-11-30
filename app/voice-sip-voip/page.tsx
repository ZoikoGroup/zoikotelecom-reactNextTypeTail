import {
  SipVoipHero,
  TwoWaysToCallOverIpSection,
  PowerInternetAndEmergencyCallsBanner,
  FourStepsToScopeItSection,
  KeepingYourNumbersSection,
  SeparateStagesClearChecksSection,
  MoreLandlinesAndVoiceSection,
  SipAndVoipFaqsSection,
  LetsScopeYourIpCallingCta,
} from "./components";

export default function VoiceSipVoipPage() {
  return (
    <main>
      <SipVoipHero />
      <TwoWaysToCallOverIpSection />
      <PowerInternetAndEmergencyCallsBanner />
      <FourStepsToScopeItSection />
      <KeepingYourNumbersSection />
      <SeparateStagesClearChecksSection />
      <MoreLandlinesAndVoiceSection />
      <SipAndVoipFaqsSection />
      <LetsScopeYourIpCallingCta />
    </main>
  );
}
