import Link from "next/link";
import { Icon } from "./icons";
import { BUSINESS_POINTS } from "./network-data";

export default function BusinessSection() {
  return (
    <section className="biz" aria-labelledby="aon-biz">
      <div className="w">
        <small className="kk">Business</small>
        <h2 id="aon-biz">Connecting more than one site?</h2>
        <p>We’ll plan with you site by site rather than promising blanket coverage.</p>
        <ul>
          {BUSINESS_POINTS.map((b) => (
            <li key={b}><Icon name="check" size={14} /> {b}</li>
          ))}
        </ul>
        <Link className="btn pk glow sm" href="/business-solutions">
          Business solutions <Icon name="chevronRight" size={14} />
        </Link>
      </div>
    </section>
  );
}
