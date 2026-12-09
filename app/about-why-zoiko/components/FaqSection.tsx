import Image from "next/image";
import { Icon } from "./icons";
import { FAQS, IMG } from "./why-zoiko-data";

export default function FaqSection() {
  return (
    <section className="tint" id="faqs" aria-labelledby="awz-06">
      <div className="w faqw">
        <div className="fimg">
          <Image src={`${IMG}/faq.webp`} alt="" fill sizes="380px" />
        </div>
        <div>
          <div className="sh">
            <i className="ey"><em>06</em>Questions</i>
            <h2 id="awz-06">Why Zoiko <span className="hl">FAQs</span></h2>
          </div>
          <div className="fq">
            {FAQS.map(([q, a]) => (
              <details key={q}>
                <summary>{q}<Icon name="plus" size={16} /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
