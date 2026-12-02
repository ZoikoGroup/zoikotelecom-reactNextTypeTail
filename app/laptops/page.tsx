import {
  LaptopsDecodedHero,
  StartWithHowYoullUseLaptopAndSpecFinder,
  LaptopSpecsAndCostSections,
  LaptopsForYourTeamSection,
  LaptopsClosingSections,
  FindTheRightLaptopCta,
} from "./components";

export default function LaptopsPage() {
  return (
    <main>
      <LaptopsDecodedHero />
      <StartWithHowYoullUseLaptopAndSpecFinder />
      <LaptopSpecsAndCostSections />
      <LaptopsForYourTeamSection />
      <LaptopsClosingSections />
      <FindTheRightLaptopCta />
    </main>
  );
}
