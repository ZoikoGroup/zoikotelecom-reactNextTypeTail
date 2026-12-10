import {
  LeadershipBoardHero,
  OfficersSection,
  StructureSection,
  CommitmentsSection,
  GovernanceRegisterSection,
  WontPublishAndCheckSection,
  GovernanceFaqSection,
  KeepExploringSection,
  GovernanceOutOfDateCta,
} from "./components";

export default function LeadershipBoardPage() {
  return (
    <main className="flex w-full flex-col items-center bg-white pb-[96px]">
      <LeadershipBoardHero />
      <OfficersSection />
      <StructureSection />
      <CommitmentsSection />
      <GovernanceRegisterSection />
      <WontPublishAndCheckSection />
      <GovernanceFaqSection />
      <KeepExploringSection />
      <GovernanceOutOfDateCta />
    </main>
  );
}
