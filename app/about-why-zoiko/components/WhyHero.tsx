import Link from "next/link";
import { Icon, type IconName } from "./icons";
import { LABEL_TEXT, type Label } from "./why-zoiko-data";

const FLOATS: { cls: string; icon: IconName; text: string; label: Label }[] = [
  { cls: "f1", icon: "wifi", text: "Full fibre & SOGEA broadband", label: "conditional" },
  { cls: "f2", icon: "layers", text: "Several services, one provider", label: "conditional" },
  { cls: "f3", icon: "file", text: "Clear terms before you buy", label: "commitment" },
  { cls: "f4", icon: "headphones", text: "UK-based support", label: "verifying" },
];

/** Decorative audience wheel — hidden from assistive tech. */
function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="stage">
      <div className="wheel">
        <span className="seg s-home">Home</span>
        <span className="seg s-biz">Business</span>
        <span className="seg s-par">Partners</span>
        <span className="tick" />
        <span className="hub">Find your <b>fit</b></span>
      </div>
      <div className="proof">
        <small>Every claim labelled</small>
        <b>Reasons with their proof</b>
        <span>So you know what’s promised, and where.</span>
      </div>
      {FLOATS.map((f) => (
        <div key={f.cls} className={`float ${f.cls}`}>
          <i><Icon name={f.icon} size={14} /></i>
          <b>{f.text}</b>
          <em className={`lb lb-${f.label}`}>{LABEL_TEXT[f.label]}</em>
        </div>
      ))}
      </div>
    </div>
  );
}

export default function WhyHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">About Zoiko</div>
          <h1>Why <span>Zoiko?</span></h1>
          <p>Honest reasons to consider Zoiko Telecom for your home, business or partnership — with what applies, and what to check first.</p>
          <div className="acts">
            <Link className="btn pk" href="#fit">
              Find your fit <Icon name="chevronRight" size={16} />
            </Link>
            <Link className="btn ol" href="#before-you-choose">Before you choose</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="check" size={13} /> Every reason shows its scope</span>
            <span className="chip"><Icon name="info" size={13} /> No blanket guarantees</span>
          </div>
        </div>
        <HeroArt />
      </div>
    </header>
  );
}
