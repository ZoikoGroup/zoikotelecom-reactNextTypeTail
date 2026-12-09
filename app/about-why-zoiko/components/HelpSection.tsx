import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { HELP, IMG } from "./why-zoiko-data";

export default function HelpSection() {
  return (
    <section className="help" id="support" aria-labelledby="awz-04">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>04</em>Support &amp; safety</i>
          <h2 id="awz-04">Help when <span className="hl">you need it</span></h2>
        </div>
        <ul className="hcards">
          {HELP.map((h) => (
            <li key={h.title} className={`t-${h.tone}`}>
              <Image src={`${IMG}/${h.img}.webp`} alt="" width={388} height={150} sizes="(max-width: 900px) 100vw, 388px" />
              <div>
                <small>{h.kicker}</small>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
                <Link href={h.href}>{h.link} →</Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="hnote"><Icon name="info" size={18} /> We only name network partners and their brands where our agreements allow us to.</p>
      </div>
    </section>
  );
}
