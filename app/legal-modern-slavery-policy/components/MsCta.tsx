import Link from "next/link";
import { Icon } from "./icons";

export default function MsCta() {
  return (
    <section className="cta">
      <div className="w">
        <div>
          <h2>Worried about <em>someone?</em></h2>
          <p>In immediate danger, call 999. Otherwise, tell us about your concern.</p>
        </div>
        <div className="bs">
          <Link className="btn pk glow" href="/contact">
            Contact Support <Icon name="chevronRight" size={16} />
          </Link>
          <Link className="btn ol" href="#concern">How to raise a concern</Link>
        </div>
      </div>
    </section>
  );
}
