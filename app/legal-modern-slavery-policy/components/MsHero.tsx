import Link from "next/link";
import { Icon } from "./icons";
import { SUPPLY_AREAS } from "./supply-chain-data";

/** Node positions (% of the art box), bottom-left to top-right. */
const POS = [
  { x: 8, y: 82 },
  { x: 26, y: 61 },
  { x: 42, y: 73 },
  { x: 59, y: 50 },
  { x: 74, y: 34 },
];
const ZOIKO = { x: 90, y: 10 };

/** Decorative supply-chain path — hidden from assistive tech. */
function HeroArt() {
  const pts = [...POS, ZOIKO].map((p) => `${p.x},${p.y}`).join(" ");
  return (
    <div className="hero-art" aria-hidden="true">
      <svg className="path" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline points={pts} fill="none" stroke="#ffffff33" strokeWidth="18" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        <polyline points={pts} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {SUPPLY_AREAS.map((a, i) => (
        <span key={a.id} className="node" style={{ left: `${POS[i].x}%`, top: `${POS[i].y}%`, color: a.color }}>
          <i><Icon name={a.icon} size={22} /></i>
          <b>{a.short}</b>
        </span>
      ))}
      <span className="node zk" style={{ left: `${ZOIKO.x}%`, top: `${ZOIKO.y}%` }}>
        <i><Icon name="shield" size={30} /></i>
        <b>Zoiko</b>
      </span>
      <div className="hcard">
        <small>Standing policy</small>
        <b>Not an annual statement</b>
        <span>A statement is only published where it applies.</span>
      </div>
      <span className="lens"><Icon name="search" size={110} strokeWidth={1.6} /></span>
      <div className="danger">
        <i><Icon name="alert" size={16} /></i>
        <div><b>In immediate danger?</b><span>Call 999</span></div>
      </div>
      <span className="ex-pill">Example categories — not a supplier list</span>
    </div>
  );
}

export default function MsHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">Legal</div>
          <h1>Modern Slavery <span>Policy</span></h1>
          <p>Our standing policy on preventing modern slavery and human trafficking in our business and supply chains — and how to raise a concern safely.</p>
          <div className="acts">
            <Link className="btn pk" href="#concern">
              Raise a concern <Icon name="chevronRight" size={16} />
            </Link>
            <Link className="btn ol" href="#supply-chain">Our supply chain</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="file" size={13} /> Standing policy</span>
            <span className="chip"><Icon name="calendar" size={13} /> Approved 4 May 2024 (as stated)</span>
          </div>
        </div>
        <HeroArt />
      </div>
    </header>
  );
}
