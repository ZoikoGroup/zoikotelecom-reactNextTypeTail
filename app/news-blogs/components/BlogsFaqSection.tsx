import Image from "next/image";
import SectionHead from "./SectionHead";

const FAQS = [
  ["Where are the blog articles?", "All our current articles are on the Blogs & News page. This page explains what we write about and how we keep articles accurate."],
  ["Are your blogs advice?", "Our blogs are general guides and commentary. They aren’t personal advice — check the details for your own situation before making a decision."],
  ["Do you promote offers in blogs?", "Sometimes, but offers are always clearly labelled and kept in a separate box, apart from the advice."],
  ["Why can’t I search the blog?", "Full search and topic pages will come once every article has been reviewed and tagged. For now, the search box above checks article titles."],
  ["What if an article is out of date?", "Articles show when they were published, and sources are dated where it matters. If you spot something out of date, please tell us."],
  ["Can I comment on articles?", "Not at the moment. If you have a question or spot a mistake, contact Support."],
];

export default function BlogsFaqSection() {
  return (
    <section className="grad" id="faqs" aria-labelledby="nb-05">
      <div className="w faq">
        <Image src="/Images/news-blogs/faq-book.webp" alt="An open book beside a coffee and glasses" width={380} height={460} />
        <div>
          <SectionHead n="05" label="Questions" id="nb-05" title="Blogs" hl="FAQs" />
          <div className="fq">
            {FAQS.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
