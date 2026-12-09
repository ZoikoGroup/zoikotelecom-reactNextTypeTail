import Image from "next/image";

const IMG = "/images/partners-partner-programme";
const BENEFITS = [
  { img: "benefit-commission", alt: "A presenter speaking to a seated team", tag: "Commercials", title: "Commission", text: "How it works is explained on request — no sample rates shown.", status: "On request", w: 572, h: 300 },
  { img: "benefit-training", alt: "People attending a training session", tag: "Enablement", title: "Training", text: "Guides and sessions — scope confirmed after approval.", status: "After approval", w: 572, h: 300 },
  { img: "benefit-support", alt: "Two colleagues reviewing a laptop", tag: "Help", title: "Partner support", text: "Channels and hours confirmed before launch.", status: "Being confirmed", w: 572, h: 300 },
  { img: "benefit-marketing", alt: "A laptop showing a marketing dashboard", tag: "Growth", title: "Marketing tools", text: "Approved materials shared in Partner Resources.", status: "After approval", w: 572, h: 300 },
];

export default function BenefitsSection() {
  return (
    <section className="alt">
      <div className="w">
        <div className="sh">
          <i><em>03</em>Benefits</i>
          <h2>What partners <span className="grad">can ask about</span></h2>
          <p>We only show a benefit once it’s confirmed. Details and amounts are set out in your agreement.</p>
        </div>
        <div className="ben">
          {BENEFITS.map((b) => (
            <article key={b.title}>
              <Image src={`${IMG}/${b.img}.webp`} alt={b.alt} width={b.w} height={b.h} />
              <div>
                <small>{b.tag}</small>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <span className="pill">{b.status}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
