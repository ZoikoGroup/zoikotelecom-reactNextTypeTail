import Link from "next/link";
import { Icon } from "./icons";
import { IMG, OFCOM_URL } from "./network-data";

const MOBILE_BOXES = [
  ["Outdoors", "Usually the strongest signal."],
  ["Indoors", "Walls, glass and basements can reduce signal."],
  ["4G", "Where available."],
  ["5G", "Where available and on a compatible phone."],
];

/** Decorative line diagram: exchange → (cabinet →) home. */
function Line({ label, fttc }: { label: string; fttc?: boolean }) {
  return (
    <div className="ln">
      <small>{label}</small>
      <div className={`lrow${fttc ? " fttc" : ""}`}>
        <span className="ex">Exchange</span>
        <span className="fib" />
        {fttc && (<><span className="cab"><em>Cabinet</em></span><span className="cu" /></>)}
        <span className="hm"><Icon name="home" size={30} /></span>
      </div>
    </div>
  );
}

export default function CoverageSection() {
  return (
    <section className="tint" id="coverage" aria-labelledby="aon-03">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>03</em>Check your area</i>
          <h2 id="aon-03">Coverage <span className="hl">and availability</span></h2>
          <p>What’s predicted isn’t always what you get — here’s how to check.</p>
        </div>
        <div className="cov">
          <article className="mob">
            <span className="bars" aria-hidden="true"><i /><i /><i /><i /></span>
            <small className="kk">Mobile coverage</small>
            <h3>Check with Ofcom</h3>
            <p>Ofcom’s independent checker shows predicted mobile coverage for your postcode, from the networks themselves. Coverage maps are predictions — real signal can vary.</p>
            <ul className="boxes">
              {MOBILE_BOXES.map(([t, d]) => (
                <li key={t}><b>{t}</b><span>{d}</span></li>
              ))}
            </ul>
            <a className="btn pk glow sm" href={OFCOM_URL} target="_blank" rel="noopener noreferrer">
              Open the Ofcom checker <Icon name="chevronRight" size={14} />
              <span className="sr"> (opens in a new tab)</span>
            </a>
          </article>

          <article className="bb" style={{ backgroundImage: `url('${IMG}/coverage-router.webp')` }}>
            <small className="kk">Broadband</small>
            <h3>Full fibre or fibre to the cabinet</h3>
            <p>What you can get depends on the line to your address.</p>
            <div className="lines" aria-hidden="true">
              <Line label="Full fibre (FTTP)" />
              <Line label="Fibre to the cabinet (FTTC)" fttc />
            </div>
            <ul className="legend">
              <li className="lg-f"><b>Fibre</b><span>All the way, or as far as the cabinet.</span></li>
              <li className="lg-c"><b>Copper</b><span>The last stretch for FTTC.</span></li>
            </ul>
            <p className="mut sm">Our online availability checker isn’t live yet. We won’t guess — ask us and a person will check your address.</p>
            <div className="acts">
              <Link className="btn pk glow sm" href="/contact-support">
                Ask us to check <Icon name="chevronRight" size={14} />
              </Link>
              <Link className="btn ghost sm" href="/broadband-check-availability">Availability page</Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
