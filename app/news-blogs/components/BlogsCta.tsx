import Link from "next/link";
import { Icon } from "./icons";

export default function BlogsCta() {
  return (
    <section className="cta">
      <div className="w">
        <div>
          <h2>Ready for a <span>good read?</span></h2>
          <p>All our current articles are on the Blogs &amp; News page.</p>
        </div>
        <div className="bs">
          <Link className="btn pk glow" href="/blogs-news">
            Blogs &amp; News <Icon name="chevronRight" size={16} />
          </Link>
          <Link className="btn ol" href="#topics">Topics</Link>
        </div>
      </div>
    </section>
  );
}
