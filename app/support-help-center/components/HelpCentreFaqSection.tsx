import PageFeedback from "./PageFeedback";

const FAQS = [
  ["What can I find in the Help Centre?", "Safe, step-by-step guides for mobile, broadband, billing and your account — plus clear routes to a person when you need one."],
  ["Can I search all support articles?", "Not yet. The search box searches the guidance on this page only. Site-wide search is on the way."],
  ["What if my broadband or eSIM isn’t working?", "Follow the step-by-step checks above for your service. If they don’t help, contact support and tell us what you’ve tried."],
  ["Can I see my bill or change payment details here?", "No. This page never shows your bills or asks for card details. Sign in to MyZoiko to manage your account."],
  ["How do I complain or get an independent review?", "Make a formal complaint and we’ll give you a reference. For eligible complaints, you can usually go to ADR after six weeks — or sooner with a deadlock letter."],
  ["How can I contact Zoiko for more help?", "Use Contact Support. Tell us your service, what’s happening and what you’ve already tried."],
];

export default function HelpCentreFaqSection() {
  return (
    <section className="alt" id="faqs">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>06</em>Questions</i>
          <h2>Help Centre <span className="grad">FAQs</span></h2>
        </div>
        <div className="fq">
          {FAQS.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <PageFeedback />
      </div>
    </section>
  );
}
