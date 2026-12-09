import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

const HREF = "/blogs-news/why-more-uk-customers-are-switching-broadband-providers-in-2026";

export default function FeaturedSection() {
  return (
    <section className="grad feat-wrap" aria-labelledby="nb-featured">
      <div className="w">
        <article className="feat">
          <Image src="/Images/news-blogs/featured-switching.webp" alt="Network cables plugged into a patch panel" width={420} height={362} />
          <div>
            <small>On the Blogs &amp; News page now</small>
            <h2 id="nb-featured">A long-form guide to switching broadband</h2>
            <p>Our most recent article explains switching provider, with a quick summary at the top and a link back to the archive.</p>
            <dl>
              <div><dt>Published</dt><dd>29 September 2026</dd></div>
              <div><dt>Type</dt><dd>Blog</dd></div>
              <div><dt>Status</dt><dd>Older posts are being reviewed for completeness</dd></div>
            </dl>
            <Link className="btn pk glow" href={HREF}>Read on Blogs &amp; News <Icon name="chevronRight" size={16} /></Link>
          </div>
        </article>
      </div>
    </section>
  );
}
