import { Inter, Poppins } from "next/font/google";
import "./news-blogs.css";
import BlogsHero from "./BlogsHero";
import ReviewNotice from "./ReviewNotice";
import TopicsSection from "./TopicsSection";
import FeaturedSection from "./FeaturedSection";
import TrustSection from "./TrustSection";
import SearchSection from "./SearchSection";
import BlogsFaqSection from "./BlogsFaqSection";
import MoreSection from "./MoreSection";
import BlogsCta from "./BlogsCta";

const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--nb-font" });
const head = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], style: ["normal", "italic"], variable: "--nb-head" });

/** Section order follows the design: hero, notice, 01 topics, featured, 02 reading, 04 search, 05 FAQs, 06 keep reading, CTA. */
export default function NewsBlogs() {
  return (
    <main className={`nb ${body.variable} ${head.variable}`}>
      <BlogsHero />
      <ReviewNotice />
      <TopicsSection />
      <FeaturedSection />
      <TrustSection />
      <SearchSection />
      <BlogsFaqSection />
      <MoreSection />
      <BlogsCta />
    </main>
  );
}
