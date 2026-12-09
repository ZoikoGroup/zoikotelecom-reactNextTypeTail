import Link from "next/link";
import { Icon } from "./icons";

export default function BroadbandNote() {
  return (
    <div className="w">
      <aside className="bbnote" aria-label="Broadband-specific page">
        <Icon name="info" size={18} />
        <p>
          <b>Looking for broadband specifically?</b> Our broadband page explains why to choose Zoiko Broadband. This page covers
          Zoiko Telecom as a whole. <Link href="/why-zoiko">Why Zoiko Broadband</Link>
        </p>
      </aside>
    </div>
  );
}
