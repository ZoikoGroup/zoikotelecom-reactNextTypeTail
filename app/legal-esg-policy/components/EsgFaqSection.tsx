const FAQS = [
  ["Do you have a net zero target?", "Not yet. We won’t publish a target until it has a date, a baseline and a method behind it."],
  ["Why don’t you show carbon figures?", "We haven’t published verified figures yet. When we do, each will show its period, method and any assurance — a blank means not published, never zero."],
  ["Is this policy certified or audited?", "No. These are our commitments, not certifications. We’ll say clearly if any claim is independently assured."],
  ["What does “Commitment” mean on a claim?", "It’s something we intend to do. It isn’t a measured result, and we label it so it can’t be mistaken for one."],
  ["When was this policy approved?", "The current policy states management approval on 4 May 2024. A newer review hasn’t been confirmed yet."],
  ["How do I report a concern about a supplier?", "Our Modern Slavery Policy explains how to raise a concern about exploitation safely."],
];

export default function EsgFaqSection() {
  return (
    <section className="alt" id="faqs" aria-labelledby="esg-07">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>07</em>Questions</i>
          <h2 id="esg-07">ESG Policy <span className="grad">FAQs</span></h2>
        </div>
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
