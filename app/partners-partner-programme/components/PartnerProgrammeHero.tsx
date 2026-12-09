import Link from "next/link";
import { Icon, type IconName } from "./icons";

const STAGES = [
  { label: "Explore", color: "#e6177e" },
  { label: "Apply", color: "#7c3aed" },
  { label: "Review", color: "#3b6bff" },
  { label: "Agreement", color: "#c026a3" },
  { label: "Onboarding", color: "#f59e0b" },
];
const CARDS: { model: string; icon: IconName; lines: string[] }[] = [
  { model: "Referral", icon: "monitor", lines: ["You introduce", "Zoiko contracts", "Zoiko supports"] },
  { model: "Reseller", icon: "users", lines: ["You sell", "Roles set by agreement", "Training on approval"] },
  { model: "Technology", icon: "cpu", lines: ["You integrate", "Fit review first", "Separate route"] },
];

export default function PartnerProgrammeHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">Partners</div>
          <h1>
            Partner
            <br />
            <span>Programme</span>
          </h1>
          <p>
            Understand how partnering with Zoiko Telecom works — the partner models, who it’s for and what happens
            before any agreement.
          </p>
          <div className="acts">
            <Link className="btn pk" href="#models">Compare partner models <Icon name="chevronRight" size={16} /></Link>
            <Link className="btn ol" href="#apply">Apply now</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="checkCircle" size={14} /> No deadlines or earnings claims</span>
            <span className="chip"><Icon name="info" size={14} /> A person reviews every application</span>
          </div>
        </div>
        <div className="cards" aria-hidden="true">
          {CARDS.map((c) => (
            <div className="mc" key={c.model}>
              <span className="mi"><Icon name={c.icon} size={18} /></span>
              <small>Model</small>
              <b>{c.model}</b>
              <ul>{c.lines.map((l) => (<li key={l}>{l}</li>))}</ul>
              <em className="mx">Example</em>
            </div>
          ))}
        </div>
        <ol className="steps" aria-label="Enrolment stages">
          {STAGES.map((s, i) => (
            <li key={s.label}>
              <b className="num" style={{ background: s.color }}>{i + 1}</b>{s.label}
              {i < STAGES.length - 1 && <Icon name="chevronRight" size={12} className="sep" />}
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}
