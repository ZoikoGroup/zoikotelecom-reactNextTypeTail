import Link from "next/link";
import { Icon } from "./icons";

/** Decorative press-release layout mock — hidden from assistive tech. */
function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="paper back" />
      <div className="paper">
        <div className="ph"><b>ZOIKO TELECOM</b><i /></div>
        <small>Press release · Layout</small>
        <span className="bar" /><span className="bar short" />
        <em>[City], [date] —</em>
        <span className="ln" /><span className="ln" /><span className="ln" /><span className="ln s" />
        <div className="qt"><span className="ln" /><span className="ln s" /></div>
        <span className="ln" /><span className="ln" /><span className="ln" />
        <small className="about">About Zoiko Telecom</small>
        <span className="ln" /><span className="ln s" />
      </div>
      <div className="stamp">Approved statements only</div>
      <div className="off"><small>Official</small><b>Company statements</b><span>Separate from news and blogs</span></div>
      <div className="none"><i><Icon name="file" size={16} /></i><div><b>No releases published yet</b><span>We won’t show placeholders</span></div></div>
    </div>
  );
}

export default function PressHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">News &amp; resources</div>
          <h1>Press <span>Releases</span></h1>
          <p>Official statements from Zoiko Telecom — approved, dated and attributed before they’re published.</p>
          <div className="acts">
            <Link className="btn pk glow" href="#archive">
              Release archive <Icon name="chevronRight" size={16} />
            </Link>
            <Link className="btn ol" href="#media">Media enquiries</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="shield" size={13} /> Approved before release</span>
            <span className="chip"><Icon name="info" size={13} /> No releases published yet</span>
          </div>
        </div>
        <HeroArt />
      </div>
    </header>
  );
}
