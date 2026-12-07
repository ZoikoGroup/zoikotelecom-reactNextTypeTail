import Link from "next/link";
import { Icon } from "./icons";

export default function PoliciesCta() {
  return (
    <section className="cta">
      <div className="w">
        <div>
          <h2>Can’t find <span>what you need?</span></h2>
          <p>Tell us what you’re looking for and we’ll point you to the right policy.</p>
        </div>
        <div className="bs">
          <Link className="btn pk" href="/contact">
            Contact Support <Icon name="chevronRight" size={16} />
          </Link>
          <Link className="btn ol" href="#policies">Search policies</Link>
        </div>
      </div>
    </section>
  );
}
