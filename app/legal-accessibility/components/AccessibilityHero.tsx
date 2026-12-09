import Link from "next/link";
import { Icon } from "./icons";

/** Decorative "same form, three ways" illustration — hidden from assistive tech. */
function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="yw">
        <small>One page</small>
        <b>Your way</b>
        <span>Text size, contrast, spacing and motion</span>
      </div>
      <div className="fm f-std">
        <small>Standard</small>
        <b>Contact us</b>
        <i /><i /><i /><i />
        <em>Send</em>
      </div>
      <div className="fm f-lg">
        <small>Larger text</small>
        <b>Contact us</b>
        <i /><i />
        <em>Send</em>
      </div>
      <div className="fm f-hc">
        <small>Higher contrast</small>
        <b>Contact us</b>
        <i /><i /><i />
        <em>Send</em>
      </div>
      <span className="tgt"><i><Icon name="check" size={12} /></i>Target: WCAG 2.2 AA</span>
      <div className="cap"><small>Captions</small><b>“Choose how this page looks.”</b></div>
    </div>
  );
}

export default function AccessibilityHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">Legal</div>
          <h1>Accessibility</h1>
          <p>How we’re making our website and services easier to use for everyone — and how to tell us when something doesn’t work for you.</p>
          <div className="acts">
            <Link className="btn pk glow" href="#help">
              Report a barrier <Icon name="chevronRight" size={16} />
            </Link>
            <Link className="btn ol" href="#reading-options">Reading options</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="check" size={13} /> No sign-in needed</span>
            <span className="chip"><Icon name="info" size={13} /> Target: WCAG 2.2 AA</span>
          </div>
        </div>
        <HeroArt />
      </div>
    </header>
  );
}
