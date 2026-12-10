import Link from "next/link";
import { Icon } from "./icons";
import { HELP, IMG } from "./network-data";

export default function HelpSection() {
  return (
    <section id="help" aria-labelledby="aon-04">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>04</em>When things go wrong</i>
          <h2 id="aon-04">Problems <span className="hl">and help</span></h2>
          <p>Coverage tells you what’s predicted. Service status tells you what’s happening now.</p>
        </div>
        <ul className="hcards">
          {HELP.map((h) => (
            <li key={h.title} className={`t-${h.tone}`} style={{ backgroundImage: `url('${IMG}/${h.img}.webp')` }}>
              <i className="ic"><Icon name={h.icon} size={16} /></i>
              <h3>{h.title}</h3>
              <p>{h.body}</p>
              <Link href={h.href}>{h.link} →<span className="sr"> — {h.title}</span></Link>
            </li>
          ))}
        </ul>
        <p className="pnote">
          <Icon name="power" size={16} />
          <span>
            <b>Power cuts and 999.</b> Digital home phone services usually stop working in a power cut or broadband fault,
            unless you have a battery backup. Keep a charged mobile phone to call 999. If you depend on your landline,
            tell us — extra help may be available.
          </span>
        </p>
      </div>
    </section>
  );
}
