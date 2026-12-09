import Link from "next/link";
import { Icon } from "./icons";

export default function PressCta() {
  return (
    <section className="cta">
      <div className="w">
        <div>
          <h2>From the <span>media?</span></h2>
          <p>Get in touch and tell us what you need.</p>
        </div>
        <div className="bs">
          <Link className="btn pk glow" href="/contact">
            Contact Support <Icon name="chevronRight" size={16} />
          </Link>
          <Link className="btn ol" href="/blogs-news">News</Link>
        </div>
      </div>
    </section>
  );
}
