import Link from "next/link";
import { Icon } from "./icons";

export default function WhyCta() {
  return (
    <section className="cta" aria-labelledby="awz-cta">
      <div className="w">
        <div>
          <h2 id="awz-cta">Find your <span>fit</span></h2>
          <p>Check availability at your address, or ask us anything.</p>
        </div>
        <div className="acts">
          <Link className="btn pk glow" href="/broadband-check-availability">
            Check availability <Icon name="chevronRight" size={16} />
          </Link>
          <Link className="btn ol" href="/contact-support">Contact Support</Link>
        </div>
      </div>
    </section>
  );
}
