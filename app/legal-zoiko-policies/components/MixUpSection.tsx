const PAIRS = [
  { is: "Terms & Conditions", isText: "The terms for using our website.", isnt: "Your service contract", isntText: "Mobile or broadband plans may have their own terms." },
  { is: "Vulnerability Policy", isText: "How we support customers in vulnerable circumstances.", isnt: "Security reporting", isntText: "It’s not a route for reporting software or security issues." },
  { is: "Modern Slavery Policy", isText: "Our standing policy and approach.", isnt: "An annual statement", isntText: "A statement is only published where it applies." },
  { is: "ESG Policy", isText: "Our commitments on environment, social and governance.", isnt: "Verified figures", isntText: "We don’t show metrics or targets unless they’re verified." },
];

export default function MixUpSection() {
  return (
    <section id="which-is-which">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>03</em>Which is which?</i>
          <h2>Easy to <span className="grad">mix up</span></h2>
          <p>A few policies are often confused with something else.</p>
        </div>
        <ul className="mix">
          {PAIRS.map((p) => (
            <li key={p.is}>
              <div className="is"><small>This is</small><b>{p.is}</b><span>{p.isText}</span></div>
              <span className="not">not</span>
              <div><small>It isn’t</small><b>{p.isnt}</b><span>{p.isntText}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
