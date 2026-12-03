import {
  TradeInHero,
  TradeInRecycleOrUpgradeSection,
  BackUpSignOutEraseSection,
  TradeValueAndEligibilitySections,
  InspectionShippingAndPayoutSection,
  TradeUpgradingAndClosingSections,
} from "./components";

export default function TradeInUpgradePage() {
  return (
    <main>
      <TradeInHero />
      <TradeInRecycleOrUpgradeSection />
      <BackUpSignOutEraseSection />
      <TradeValueAndEligibilitySections />
      <InspectionShippingAndPayoutSection />
      <TradeUpgradingAndClosingSections />
    </main>
  );
}
