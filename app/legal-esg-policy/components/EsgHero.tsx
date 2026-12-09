import Link from "next/link";
import { Icon } from "./icons";

/** Decorative E/S/G Venn diagram — hidden from assistive tech. */
function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="venn">
        <span className="c ce"><i><Icon name="globe" size={16} /></i><b>E</b><small>Environmental</small></span>
        <span className="c cs"><i><Icon name="users" size={16} /></i><b>S</b><small>Social</small></span>
        <span className="c cg"><b>G</b><small>Governance</small></span>
        <span className="mid"><b>ESG</b><small>Policy</small></span>
      </div>
      <div className="hcard">
        <i><Icon name="calendar" size={13} /></i>
        <div>
          <b>Approved 4 May 2024 (as stated)</b>
          <span>A newer review hasn’t been confirmed</span>
        </div>
      </div>
    </div>
  );
}

export default function EsgHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">Legal</div>
          <h1>ESG <span>Policy</span></h1>
          <p>Our environmental, social and governance commitments — with every claim clearly labelled, so you know what’s a promise and what’s proven.</p>
          <div className="acts">
            <Link className="btn pk" href="#claims">
              Explore our claims <Icon name="chevronRight" size={16} />
            </Link>
            <Link className="btn ol" href="#figures">Evidence &amp; figures</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="check" size={13} /> No figure without evidence</span>
            <span className="chip"><Icon name="info" size={13} /> Commitments, not certifications</span>
          </div>
        </div>
        <HeroArt />
      </div>
    </header>
  );
}
