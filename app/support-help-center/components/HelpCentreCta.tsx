import Link from "next/link";
import { Icon } from "./icons";

export default function HelpCentreCta() {
  return (
    <section className="cta">
      <div className="w">
        <div>
          <h2>Still need a hand?</h2>
          <p>Our team can help when the guides don’t.</p>
        </div>
        <div className="bs">
          <Link className="btn pk" href="/contact">
            Contact Support <Icon name="chevronRight" size={16} />
          </Link>
          <Link className="btn ol" href="#search">Search again</Link>
        </div>
      </div>
    </section>
  );
}
