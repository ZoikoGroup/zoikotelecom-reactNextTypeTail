import {
  TabletsHero,
  HowWillYouUseTabletSection,
  WifiOnlyOrCellularSection,
  WhichSuitsYouTabletSection,
  TabletAccessoriesAndCostSection,
  TabletsForYourTeamSection,
  TabletsClosingSections,
  FindTheRightTabletCta,
} from "./components";

export default function TabletsPage() {
  return (
    <main>
      <TabletsHero />
      <HowWillYouUseTabletSection />
      <WifiOnlyOrCellularSection />
      <WhichSuitsYouTabletSection />
      <TabletAccessoriesAndCostSection />
      <TabletsForYourTeamSection />
      <TabletsClosingSections />
      <FindTheRightTabletCta />
    </main>
  );
}
