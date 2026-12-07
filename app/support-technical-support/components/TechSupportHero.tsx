import Link from "next/link";
import { Icon, type IconName } from "./icons";

const PILLS: { label: string; icon: IconName; color: string }[] = [
  { label: "Mobile & eSIM", icon: "smartphone", color: "#e6177e" },
  { label: "Landline", icon: "phone", color: "#7c3aed" },
  { label: "Business", icon: "briefcase", color: "#b0188f" },
  { label: "IoT", icon: "cpu", color: "#1c2a6b" },
  { label: "Broadband", icon: "wifi", color: "#3b6bff" },
];

/** Decorative preview of the troubleshooter — hidden from assistive tech. */
function HeroPreview() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="mock">
        <div className="bars"><i className="on" /><i className="on pk" /><i /><i /><i /></div>
        <small>Step 2 of 5</small>
        <b>Check your equipment lights</b>
        <span className="q">What do you see on your router?</span>
        <div className="lights">
          <span><i style={{ background: "#3b6bff" }} />Power</span>
          <span><i style={{ background: "#f5a524" }} />Internet</span>
          <span><i style={{ background: "#3b6bff" }} />Wi-Fi</span>
        </div>
        <span className="opt sel">A light is orange or red</span>
        <span className="opt">All lights look normal</span>
        <span className="opt">I’m not sure</span>
        <div className="mnav"><span>Back</span><span className="nx">Next</span></div>
      </div>
      <ul className="pills">
        {PILLS.map((p) => (
          <li key={p.label}><i style={{ background: p.color }}><Icon name={p.icon} size={12} /></i>{p.label}</li>
        ))}
      </ul>
      <div className="glass">
        <small>Safe steps</small>
        <b>One safe check at a time</b>
        <span>Skip anything you’re not comfortable with.</span>
      </div>
    </div>
  );
}

export default function TechSupportHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">Support</div>
          <h1>
            Technical <span>Support</span>
          </h1>
          <p>
            Fix problems with your broadband, mobile, landline or business services — one safe step at a time, with a
            person when you need one.
          </p>
          <div className="acts">
            <Link className="btn pk" href="#troubleshooter">
              Start troubleshooting <Icon name="chevronRight" size={16} />
            </Link>
            <Link className="btn ol" href="/report-a-problem">Check service status</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="check" size={13} /> Never asks for PINs, codes or passwords</span>
            <span className="chip"><Icon name="info" size={13} /> No live fault check yet</span>
          </div>
        </div>
        <HeroPreview />
      </div>
    </header>
  );
}
