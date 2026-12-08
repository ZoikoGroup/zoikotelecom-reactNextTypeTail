import Image from "next/image";
import Link from "next/link";

const IMG = "/Images/support-technical-support";
const LINKS = [
  { img: "more-status", alt: "A city skyline at sunset", tag: "Support", title: "Service Status", text: "Published problems and planned work.", cta: "Check status", href: "/report-a-problem" },
  { img: "more-help-centre", alt: "A person typing on a laptop", tag: "Support", title: "Help Centre", text: "Guides and answers.", cta: "Visit Help Centre", href: "/support-help-center" },
  { img: "more-routers", alt: "Network cables in a router", tag: "Devices", title: "Routers & Hubs", text: "Home network equipment explained.", cta: "Explore", href: "/dev-routers-hub" },
];

export default function MoreHelpSection() {
  return (
    <section id="more-help">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>05</em>Support</i>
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
