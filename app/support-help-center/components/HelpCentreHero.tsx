import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

export default function HelpCentreHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">Support</div>
          <h1>
            Help <span>Centre</span>
          </h1>
          <p>
            Find support for your mobile, broadband, billing and account — with safe, step-by-step guides and clear
            routes to a person when you need one.
          </p>
          <div className="acts">
            <Link className="btn pk" href="#search">
              Search this page <Icon name="chevronRight" size={16} />
            </Link>
            <Link className="btn ol" href="/contact">Contact Support</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="checkCircle" size={14} /> Guides for your exact service</span>
            <span className="chip"><Icon name="info" size={14} /> No “24/7 guaranteed fix” claims</span>
          </div>
        </div>
        <div className="hero-art">
          <Image
            src="/Images/support-help-centre/hero-illustration.webp"
            alt=""
            width={959}
            height={630}
            priority
            sizes="(max-width: 900px) 380px, 500px"
          />
        </div>
      </div>
    </header>
  );
}
