import Image from "next/image";
import SectionHead from "./SectionHead";

const FAQS = [
  ["Does your website meet WCAG 2.2 AA?", "It’s the standard we design to. Testing isn’t complete, so we don’t claim the website fully meets it yet. We’ll publish results with dates and methods."],
  ["How do I report a problem?", "Contact Support and tell us which page or service, what you were trying to do and what happened."],
  ["Can I get information in another format?", "Yes, you can ask. Contact Support and tell us which document you need and the format that works for you."],
  ["Do I have to tell you about my disability?", "No. You only need to tell us what’s getting in the way and what would help."],
  ["Do the reading options change other pages?", "No. They only change this page and reset when you leave it. Your browser and device settings can make changes on every website."],
  ["What if I need extra support with my service?", "Our Vulnerability Policy explains the extra support available if your circumstances make using our services harder."],
];

export default function AccessibilityFaqSection() {
  return (
    <section id="faqs" aria-labelledby="ac-05">
      <div className="w faq">
        <Image src="/Images/legal-accessibility/faq-friends.webp" alt="Friends chatting around a table with a laptop" width={380} height={440} />
        <div>
          <SectionHead n="05" label="Questions" id="ac-05" title="Accessibility" hl="FAQs" />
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
