import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import type { ServiceId } from "./troubleshooter-data";

const IMG = "/Images/support-technical-support";
const CARDS: { id: ServiceId; img: string; alt: string; title: string; text: string; tags: string[]; tone: "b" | "p" }[] = [
  { id: "broadband", img: "service-broadband", alt: "Network cables plugged into a router", title: "Broadband & Wi-Fi", text: "Home connection and Wi-Fi.", tags: ["No internet", "Slow", "Weak Wi-Fi"], tone: "b" },
  { id: "mobile", img: "service-mobile", alt: "A smartphone home screen", title: "Mobile & eSIM", text: "Signal, data, calls and eSIM.", tags: ["No signal", "No data", "eSIM"], tone: "p" },
  { id: "landline", img: "service-landline", alt: "People working on laptops", title: "Landline & VoIP", text: "Home phone and digital voice.", tags: ["No dial tone", "Calls fail"], tone: "b" },
  { id: "business", img: "service-business", alt: "A team working together at laptops", title: "Business & IoT", text: "Phone systems, sites and devices.", tags: ["Site outage", "Device offline"], tone: "p" },
];

export default function ChooseServiceSection({ onPick }: { onPick: (id: ServiceId) => void }) {
  return (
    <section id="choose-service">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>01</em>Choose your service</i>
          <h2>What’s <span className="grad">not working?</span></h2>
        </div>
        <div className="svc">
          {CARDS.map((c) => (
            <a href="#troubleshooter" key={c.id} onClick={() => onPick(c.id)} aria-label={`${c.title}: start troubleshooting`}>
              <Image src={`${IMG}/${c.img}.webp`} alt={c.alt} width={288} height={120} />
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ul className={`tags ${c.tone}`}>
                  {c.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </a>
          ))}
        </div>
        <div className="ctr">
          <Link className="btn pk sh-pk" href="#troubleshooter">
            Start the troubleshooter <Icon name="chevronRight" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
