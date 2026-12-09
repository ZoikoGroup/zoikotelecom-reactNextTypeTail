import {
  ZoikoNewsHero,
  ContentTypesSection,
  NewsDesksSection,
  SearchNewsSection,
  ArticleAnatomySection,
  CorrectionsUpdatesSection,
  PublishingProcessSection,
  NewsFaqsSection,
  KeepReadingSection,
  NewsBottomCta,
} from "./components";

export default function FooterNewsNewsPage() {
  return (
    <main>
      <ZoikoNewsHero />
      <ContentTypesSection />
      <NewsDesksSection />
      <SearchNewsSection />
      <ArticleAnatomySection />
      <CorrectionsUpdatesSection />
      <PublishingProcessSection />
      <NewsFaqsSection />
      <KeepReadingSection />
      <NewsBottomCta />
    </main>
  );
}
