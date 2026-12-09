import SectionHead from "./SectionHead";
import { Icon } from "./icons";

const ITEMS = [
  ["Act responsibly", "Treat people fairly in our own business."],
  ["Expect the same of suppliers", "Set clear expectations with the organisations we work with."],
  ["Check and act", "Look for risks and act when we find concerns."],
  ["Speak up safely", "Make it possible to raise concerns without fear."],
];

export default function CommitmentsSection() {
  return (
    <section className="tint" id="commitments" aria-labelledby="ms-02">
      <div className="w">
        <SectionHead n="02" label="Our commitments" id="ms-02" title="What we" hl="commit to" />
        <div className="cm">
          <blockquote>
            <span aria-hidden="true">“</span>
            <p>We’re committed to preventing modern slavery and human trafficking in our business and our supply chains.</p>
          </blockquote>
          <ul>
            {ITEMS.map(([t, d]) => (
              <li key={t}>
                <i><Icon name="check" size={13} /></i>
                <div><b>{t}</b><span>{d}</span></div>
              </li>
            ))}
          </ul>
        </div>
        <p className="note vi"><Icon name="info" size={16} />We don’t claim our supply chain is free of risk. We describe what we do and publish results only once they’ve been checked.</p>
      </div>
    </section>
  );
}
