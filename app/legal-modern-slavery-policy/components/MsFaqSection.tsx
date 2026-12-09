import SectionHead from "./SectionHead";

const FAQS = [
  ["Is this your annual modern slavery statement?", "No. This is our standing policy. An annual statement is a separate document that’s only required for some organisations — we’ll publish one here if it applies."],
  ["How do I report a concern?", "Contact Support and say it’s a modern slavery concern. If someone is in immediate danger, call 999 first."],
  ["Will my report be confidential?", "We’ll only share what you tell us with the people who need it to look into the concern. Only share the details that are needed."],
  ["When was this policy approved?", "The current policy states management approval on 4 May 2024. A newer review hasn’t been confirmed yet."],
  ["Is this about customer vulnerability?", "No. If you need extra support with your own circumstances, see our Vulnerability Policy."],
  ["Do you guarantee there’s no modern slavery in your supply chain?", "No. We don’t claim our supply chain is free of risk. We describe how we look for and act on risk, and publish results only once they’ve been checked."],
];

export default function MsFaqSection() {
  return (
    <section className="alt" id="faqs" aria-labelledby="ms-09">
      <div className="w">
        <SectionHead n="09" label="Questions" id="ms-09" title="Modern Slavery Policy" hl="FAQs" />
        <div className="fq">
          {FAQS.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
