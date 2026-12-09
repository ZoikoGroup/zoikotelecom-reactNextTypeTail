import Image from "next/image";
import SectionHead from "./SectionHead";

const FAQS = [
  ["Why are there no press releases?", "We haven’t issued an official statement yet. We only list releases that have been approved and published — we won’t show placeholders."],
  ["How is a press release different from news?", "A press release is an official, approved statement from the company, dated and with the issuer named. News and blogs cover updates, guides and commentary."],
  ["How do I contact the press team?", "A dedicated media contact isn’t published yet. Use Contact Support and say your enquiry is from the media."],
  ["Can I download your logo?", "Not yet. Logos and other press assets will be available here, with usage guidelines, once they’re approved."],
  ["What if a release contains a mistake?", "We’ll correct it in the open. Corrections are dated and kept with the release."],
  ["Do you publish releases early?", "No. Embargoed releases never appear here before their release time."],
];

export default function PressFaqSection() {
  return (
    <section className="grad" id="faqs" aria-labelledby="pr-06">
      <div className="w faq">
        <Image src="/Images/press-releases/faq-microphone.webp" alt="A microphone in front of a blurred audience" width={380} height={580} />
        <div>
          <SectionHead n="06" label="Questions" id="pr-06" title="Press Releases" hl="FAQs" />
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
