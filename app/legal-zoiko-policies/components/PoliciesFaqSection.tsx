const FAQS = [
  ["Is this page a legal agreement?", "No. It’s an index to help you find our policies. Each policy’s own page holds the wording that applies."],
  ["Why isn’t there a review date on every card?", "We only show a review date once it’s been confirmed. Until then, the card says “Shown once confirmed” rather than guessing."],
  ["Are the website terms my phone or broadband contract?", "No. Our Terms & Conditions cover using the website. Your mobile, broadband or other service may have its own separate terms."],
  ["Is the Vulnerability Policy for reporting security issues?", "No. It explains how we support customers in vulnerable circumstances. It isn’t a route for reporting software or security issues."],
  ["Where is the accessibility page?", "A dedicated accessibility page isn’t available yet. Contact Support and we’ll help — including sending information in another format."],
  ["Can I get a policy in another format?", "Yes. Contact Support and tell us the policy and the format you need, such as large print."],
];

export default function PoliciesFaqSection() {
  return (
    <section id="faqs">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>05</em>Questions</i>
          <h2>Zoiko Policies <span className="grad">FAQs</span></h2>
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
