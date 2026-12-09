import Link from "next/link";
import { Icon } from "./icons";
import { RELEASES } from "./releases-data";

export default function StatusNotice() {
  if (RELEASES.length) return null;
  return (
    <div className="notice-wrap">
      <div className="w">
        <p className="notice" role="note">
          <Icon name="info" size={18} />
          <span>
            <b>No press releases are published yet.</b> When we issue an official statement, it’ll appear here with its date, issuer and any corrections. For company news, see <Link href="/blogs-news">News</Link>; for guides, see <Link href="/blogs-news">Blogs</Link>.
          </span>
        </p>
      </div>
    </div>
  );
}
