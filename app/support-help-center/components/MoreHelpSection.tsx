import Image from "next/image";
import Link from "next/link";

const IMG = "/Images/support-help-centre";
const LINKS = [
  { img: "more-billing", alt: "A person checking a bill with a calculator", tag: "Support", title: "Billing & Payments", text: "Bills, payments and staying safe.", cta: "Billing help", href: "/support-billing-payments" },
  { img: "more-contact", alt: "A laptop on a desk", tag: "Support", title: "Contact Support", text: "Ways to reach us.", cta: "Contact us", href: "/contact" },
  { img: "more-routers", alt: "Network cables in a router", tag: "Devices", title: "Routers & Hubs", text: "Home network equipment explained.", cta: "Explore", href: "/dev-routers-hub" },
];

export default function MoreHelpSection() {
  return (
    <section id="more-help">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>07</em>Support</i>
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
