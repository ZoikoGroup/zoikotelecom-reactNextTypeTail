import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

/** Decorative open-book article mock — hidden from assistive tech. */
function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="book">
        <div className="pg l">
          <Image src="/Images/news-blogs/hero-router.webp" alt="" width={235} height={175} />
          <small>Guides</small>
          <b>Get more from your broadband</b>
          <i /><i /><i className="s" />
        </div>
        <div className="pg r">
          <div className="sum"><small>Quick summary</small><i /><i /><i className="s" /></div>
          <i /><i /><i className="s" /><i /><i /><i className="s" /><i /><i />
        </div>
        <span className="ribbon" />
        <span className="tab t1" /><span className="tab t2" /><span className="tab t3" />
      </div>
      <div className="src"><i><Icon name="link" size={15} /></i><div><b>Sources linked</b><span>Dated where it matters</span></div></div>
      <div className="ob"><small>Our blog</small><b>Helpful, honest, sourced</b><span>Guides and commentary — offers always labelled.</span></div>
    </div>
  );
}

export default function BlogsHero() {
  return (
    <header className="hero">
      <div className="w">
        <div>
          <div className="k">News &amp; resources</div>
          <h1>Zoiko <span>Blogs</span></h1>
          <p>Practical guides and commentary on broadband, mobile and staying connected — written to help, not to sell.</p>
          <div className="acts">
            <Link className="btn pk glow" href="/blogs-news">
              Read on Blogs &amp; News <Icon name="chevronRight" size={16} />
            </Link>
            <Link className="btn ol" href="#topics">Browse topics</Link>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="check" size={13} /> Offers clearly labelled</span>
            <span className="chip"><Icon name="link" size={13} /> Sources linked</span>
          </div>
        </div>
        <HeroArt />
      </div>
    </header>
  );
}
