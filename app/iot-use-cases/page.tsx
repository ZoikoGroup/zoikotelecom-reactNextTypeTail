import type { Metadata } from "next";
import {
  UseCasesHero,
  UseCaseHubSection,
  ConnectivityFitSection,
  RequirementsBuilderSection,
  BoundariesSection,
  MoreIotSection,
  UseCasesFaqSection,
  UseCasesCta,
} from "./components";

export const metadata: Metadata = {
  title: "IoT Use Cases | Zoiko Telecom",
  description:
    "Illustrative examples of connected-device monitoring and the business connectivity considerations behind them.",
};

export default function IotUseCasesPage() {
  return (
    <main>
      <UseCasesHero />
      <UseCaseHubSection />
      <ConnectivityFitSection />
      <RequirementsBuilderSection />
      <BoundariesSection />
      <MoreIotSection />
      <UseCasesFaqSection />
      <UseCasesCta />
    </main>
  );
}
