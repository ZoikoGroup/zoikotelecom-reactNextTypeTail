const FAQS = [
  ["Is this page the application?", "No. This page explains the programme. Apply on the Become a Partner page."],
  ["Which partner model should I choose?", "Compare the models above. If you’re unsure, tell us what you’d like to do and a person will advise during review."],
  ["How much commission will I earn?", "We don’t publish rates here. Commercial terms are explained on request and set out in an approved agreement."],
  ["Is there a deadline to apply?", "No. Applications are open and reviewed by a person."],
  ["Does applying make me a partner?", "No. Applying starts a review. You become a partner only once an agreement is approved."],
  ["Where do approved partners find materials and help?", "In Partner Resources, after approval and onboarding."],
];

export default function PartnerFaqSection() {
  return (
    <section className="alt">
      <div className="w">
        <div className="sh l">
          <i><em>06</em>Questions</i>
          <h2>Partner Programme <span className="grad">FAQs</span></h2>
        </div>
        <div className="fq">
          {FAQS.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
