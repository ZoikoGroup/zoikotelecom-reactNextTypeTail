import type { Metadata } from "next";
import {
  IotSolutionsHero,
  SimDifferenceSection,
  UseCasesSection,
  AssessmentAreasSection,
  DeploymentStagesSection,
  MoreIotSection,
  IotSolutionsFaqSection,
  IotSolutionsCta,
} from "./components";

export const metadata: Metadata = {
  title: "IoT Solutions | Zoiko Telecom",
  description:
    "Connectivity for business devices — trackers, sensors, meters and equipment. Start with your use case and we’ll assess connectivity requirements with you.",
};

export default function IotSolutionsPage() {
  return (
    <main>
      <IotSolutionsHero />
      <SimDifferenceSection />
      <UseCasesSection />
      <AssessmentAreasSection />
      <DeploymentStagesSection />
      <MoreIotSection />
      <IotSolutionsFaqSection />
      <IotSolutionsCta />
    </main>
  );
}
