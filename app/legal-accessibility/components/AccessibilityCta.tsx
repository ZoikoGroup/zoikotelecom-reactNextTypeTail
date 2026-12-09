import Link from "next/link";
import { Icon } from "./icons";

export default function AccessibilityCta() {
  return (
    <section className="cta">
      <div className="w">
        <div>
          <h2>Something <span>not working for you?</span></h2>
          <p>Tell us — we want to fix it.</p>
        </div>
        <div className="bs">
          <Link className="btn pk glow" href="/contact">
            Contact Support <Icon name="chevronRight" size={16} />
          </Link>
          <Link className="btn ol" href="#help">Report a barrier</Link>
        </div>
      </div>
    </section>
  );
}
