import Link from "next/link";
import { Icon } from "./icons";

export default function TechSupportCta() {
  return (
    <section className="cta">
      <div className="w">
        <div>
          <h2>Still <span>not working?</span></h2>
          <p>Tell us what’s happening — we’ll take it from here.</p>
        </div>
        <div className="bs">
          <Link className="btn pk" href="/contact">
            Contact Support <Icon name="chevronRight" size={16} />
          </Link>
          <Link className="btn ol" href="#troubleshooter">Try the troubleshooter</Link>
        </div>
      </div>
    </section>
  );
}
