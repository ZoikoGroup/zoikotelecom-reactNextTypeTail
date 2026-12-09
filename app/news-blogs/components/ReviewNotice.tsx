import Link from "next/link";
import { Icon } from "./icons";

export default function ReviewNotice() {
  return (
    <div className="notice-wrap">
      <div className="w">
        <p className="notice" role="note">
          <Icon name="info" size={18} />
          <span>
            <b>Our articles live on the “Blogs &amp; News” page.</b> We’re reviewing every post — checking each summary matches its article and every claim has a source — before we add search and topics here. <Link href="/blogs-news">Read the articles</Link>
          </span>
        </p>
      </div>
    </div>
  );
}
