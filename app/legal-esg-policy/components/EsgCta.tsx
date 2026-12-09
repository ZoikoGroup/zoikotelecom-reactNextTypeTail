import Link from "next/link";
import { Icon } from "./icons";

export default function EsgCta() {
  return (
    <section className="cta">
      <div className="w">
        <div>
          <h2>Honest about <span>our impact</span></h2>
          <p>Questions about a claim? We’ll show you what’s behind it — or tell you it isn’t published yet.</p>
        </div>
        <div className="bs">
          <Link className="btn pk" href="/contact">
            Contact Support <Icon name="chevronRight" size={16} />
          </Link>
          <Link className="btn ol" href="#claims">Explore our claims</Link>
        </div>
      </div>
    </section>
  );
}
