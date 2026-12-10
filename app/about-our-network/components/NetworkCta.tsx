import Link from "next/link";
import { Icon } from "./icons";
import { OFCOM_URL } from "./network-data";

export default function NetworkCta() {
  return (
    <section className="cta-wrap" aria-labelledby="aon-cta">
      <div className="w">
        <div className="cta">
          <div>
            <h2 id="aon-cta">Not sure what you can get?</h2>
            <p>Check mobile coverage with Ofcom, or ask us to check broadband at your address.</p>
          </div>
          <div className="acts">
            <Link className="btn pk glow" href="/contact-support">
              Ask us to check <Icon name="chevronRight" size={16} />
            </Link>
            <a className="btn ol" href={OFCOM_URL} target="_blank" rel="noopener noreferrer">
              Ofcom checker<span className="sr"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
