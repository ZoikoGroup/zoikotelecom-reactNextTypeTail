import Image from "next/image";
import Link from "next/link";

const IMG = "/Images/legal-zoiko-policies";
const LINKS = [
  { img: "more-vulnerability", alt: "Two people looking at a laptop together", tag: "Legal", title: "Vulnerability Policy", text: "Support if things are harder right now.", cta: "Read the policy", href: "/legal-vulnerability-policy" },
  { img: "more-help-centre", alt: "A person typing on a laptop", tag: "Support", title: "Help Centre", text: "Guides and answers.", cta: "Visit Help Centre", href: "/support-help-center" },
  { img: "more-contact", alt: "A laptop on a desk", tag: "Support", title: "Contact Support", text: "Ask us about a policy.", cta: "Contact us", href: "/contact" },
];

export default function MoreHelpSection() {
  return (
    <section className="alt" id="more-help">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>06</em>Support</i>
          <h2>More <span className="grad">help</span></h2>
        </div>
        <div className="ex">
          {LINKS.map((l) => (
            <Link href={l.href} key={l.title}>
              <Image src={`${IMG}/${l.img}.webp`} alt={l.alt} width={386} height={190} />
              <div>
                <span className="tg">{l.tag}</span>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
                <span className="lk">{l.cta} →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
