import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

const POINTS = [
  "Text-based help — no phone call needed",
  "Ask for information in another format",
  "Tell us if you need extra support — it won’t be used against you",
  "We’ll never ask for medical details you don’t want to share",
];

export default function ExtraSupportSection() {
  return (
    <section className="acc" id="extra-support">
      <div>
        <i className="ey">Accessibility &amp; extra support</i>
        <h2>Help that works for you</h2>
        <ul className="ck">
          {POINTS.map((p) => (
            <li key={p}><Icon name="check" size={14} /> {p}</li>
          ))}
        </ul>
        <Link className="lk" href="/contact">
          Ask for extra support <Icon name="chevronRight" size={14} />
        </Link>
      </div>
      <Image
        src="/Images/support-help-centre/accessibility-support.webp"
        alt="Two people talking through options next to a laptop"
        width={677}
        height={420}
        sizes="(max-width: 900px) 100vw, 50vw"
      />
    </section>
  );
}
