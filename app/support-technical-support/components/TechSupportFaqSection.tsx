const FAQS = [
  ["Is technical support available 24/7?", "Our guides on this page are available any time. For a person, use Contact Support — we’ll show our opening hours there rather than promise a round-the-clock fix."],
  ["Does the troubleshooter test my connection?", "No. It doesn’t run a live fault check or look at your account. It walks you through safe checks and helps you tell us what you’ve tried."],
  ["Should I reset my router?", "Restart it (switch off and on) — but don’t use the reset button or pinhole unless we ask. A full reset can wipe your settings."],
  ["Someone asked for my SIM PIN or eSIM QR code", "Don’t share it. We’ll never ask for your SIM PIN, PUK, eSIM QR code or passwords. Contact us straight away if you think someone has your details."],
  ["My landline doesn’t work in a power cut", "Digital landlines need power to work. In a power cut, use a mobile to call 999. If someone relies on the line for safety, tell us."],
  ["I’m a business admin — how do I raise a site issue?", "Contact Support and tell us the site or device group affected. Only authorised people can act for your organisation, and we’ll never ask for credentials."],
];

export default function TechSupportFaqSection() {
  return (
    <section className="alt" id="faqs">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>04</em>Questions</i>
          <h2>Technical Support <span className="grad">FAQs</span></h2>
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
