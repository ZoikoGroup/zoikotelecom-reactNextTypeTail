import Image from "next/image";
import { Icon } from "./icons";
import { IMG, LAYERS } from "./network-data";

export default function LayersSection() {
  return (
    <section id="how" aria-labelledby="aon-01">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>01</em>How it connects</i>
          <h2 id="aon-01">From your device <span className="hl">to the world</span></h2>
          <p>Four layers sit between you and the internet. Here’s what each one does.</p>
        </div>
        <ol className="layers">
          {LAYERS.map((l) => (
            <li key={l.title} className={`t-${l.tone}`}>
              <div className="lim">
                <Image src={`${IMG}/${l.img}.webp`} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 280px" />
                <i className="ic"><Icon name={l.icon} size={18} /></i>
              </div>
              <small>{l.kicker}</small>
              <h3>{l.title}</h3>
              <p>{l.body}</p>
            </li>
          ))}
        </ol>
        <p className="note">
          <Icon name="info" size={16} />
          Zoiko Telecom uses wholesale partner networks to deliver services. We’ll only name a partner where our agreement allows it.
        </p>
      </div>
    </section>
  );
}
