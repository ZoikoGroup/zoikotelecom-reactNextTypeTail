import Link from "next/link";
import { Icon, type IconName } from "./icons";

const TILES: { label: string; icon: IconName; color: string; cls?: string }[] = [
  { label: "Privacy", icon: "shield", color: "#3b6bff" },
  { label: "Terms", icon: "file", color: "#b0188f" },
  { label: "Cookies", icon: "sun", color: "#7c3aed" },
  { label: "Accessibility", icon: "eye", color: "#9aa0b8", cls: "off" },
  { label: "Vulnerability", icon: "heart", color: "#e6177e", cls: "on" },
  { label: "Modern Slavery", icon: "users", color: "#1c2a6b" },
  { label: "ESG", icon: "globe", color: "#3b6bff" },
];

/** Decorative preview of the policy index — hidden from assistive tech. */
function HeroPreview() {
  return (
    <div className="hero-art" aria-hidden="true">
      <span className="paper p1" />
      <span className="paper p2"><i /></span>
      <div className="win">
        <div className="wbar"><i /><i /><i /><span>Zoiko Policies</span></div>
        <div className="wsearch"><Icon name="search" size={11} />Search policies<span>Search</span></div>
        <div className="tiles">
          {TILES.map((t) => (
            <span key={t.label} className={t.cls}>
              <i style={{ background: t.color }}><Icon name={t.icon} size={11} /></i>
              {t.label}
              <em />
            </span>
          ))}
        </div>
      </div>
      <div className="stat"><b>7</b><span>public policies, one place</span></div>
      <svg className="seal" viewBox="0 0 120 120">
        <defs><path id="zp-seal" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
        <circle cx="60" cy="60" r="58" fill="#e6177e" />
        <circle cx="60" cy="60" r="30" fill="#fff" />
        <text fill="#fff" fontSize="10.5" fontWeight="800" letterSpacing="2.4">
          <textPath href="#zp-seal">EACH POLICY • OPENS ITS OWN PAGE •</textPath>
        </text>
        <g transform="translate(48 46)" fill="none" stroke="#e6177e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 0H4a3 3 0 0 0-3 3v22a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V8Z" /><path d="M15 0v8h8M7 15h10M7 21h10" />
        </g>
      </svg>
      <ul className="hpills">
        <li><i style={{ background: "#3b6bff" }} />Privacy & data</li>
        <li><i style={{ background: "#e6177e" }} />Service & consumer</li>
        <li><i style={{ background: "#7c3aed" }} />Corporate responsibility</li>
      </ul>
    </div>
  );
}

export default function PoliciesHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">Legal</div>
          <h1>Zoiko <span>Policies</span></h1>
          <p>Find our current public policies in one place. Each policy opens its own authoritative page.</p>
          <div className="acts">
            <Link className="btn pk" href="#policies">
              Find a policy <Icon name="chevronRight" size={16} />
            </Link>
            <Link className="btn ol" href="/contact">Ask a question</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="check" size={13} /> No sign-in needed</span>
            <span className="chip"><Icon name="file" size={13} /> Index only — no legal text copied</span>
          </div>
        </div>
        <HeroPreview />
      </div>
    </header>
  );
}
