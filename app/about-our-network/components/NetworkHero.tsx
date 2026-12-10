import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { IMG, OFCOM_URL } from "./network-data";

export default function NetworkHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">About Zoiko</div>
          <h1>Our <span>Network</span></h1>
          <p>How your mobile, broadband and phone services reach you — and how to check what’s available where you are.</p>
          <div className="acts">
            <Link className="btn pk" href="#how">
              How it connects <Icon name="chevronRight" size={16} />
            </Link>
            <a className="btn ol" href={OFCOM_URL} target="_blank" rel="noopener noreferrer">
              Ofcom coverage checker<span className="sr"> (opens in a new tab)</span>
            </a>
          </div>
          <ul className="chips">
            <li className="chip"><Icon name="phone" size={13} /> 4G and 5G where available</li>
            <li className="chip"><Icon name="wifi" size={13} /> Fibre where available</li>
            <li className="chip"><Icon name="info" size={13} /> No coverage guarantees</li>
          </ul>
        </div>
        <div className="mast">
          <Image src={`${IMG}/hero-mast.webp`} alt="A mobile phone mast against the sky" fill priority sizes="(max-width: 1100px) 80vw, 431px" />
        </div>
      </div>
    </header>
  );
}
