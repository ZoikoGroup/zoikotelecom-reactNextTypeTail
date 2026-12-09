import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { CHECKS, IMG } from "./why-zoiko-data";

export default function ChecksSection() {
  return (
    <section className="tint" id="before-you-choose" aria-labelledby="awz-checks">
      <div className="w">
        <div className="checks">
          <div className="cimg">
            <Image src={`${IMG}/checks.webp`} alt="" fill sizes="(max-width: 900px) 100vw, 540px" />
          </div>
          <div className="cbody">
            <small className="kk">Before you choose</small>
            <h2 id="awz-checks">Things worth checking</h2>
            <p className="mut">Whichever provider you choose.</p>
            <ul>
              {CHECKS.map((c) => (
                <li key={c.title}>
                  <i className={`ic t-${c.tone}`}><Icon name={c.icon} size={18} /></i>
                  <div>
                    <b>{c.title}</b>
                    <span>{c.body}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Link className="btn pk glow" href="/broadband-check-availability">
              Check availability <Icon name="chevronRight" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
