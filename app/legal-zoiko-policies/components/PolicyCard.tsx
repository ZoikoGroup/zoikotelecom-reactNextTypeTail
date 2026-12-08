import Link from "next/link";
import { Icon } from "./icons";
import { categoryLabel, type Policy } from "./policies-data";

/** `preview` renders a non-interactive copy (used in the "What each card tells you" diagram). */
export default function PolicyCard({ p, preview = false }: { p: Policy; preview?: boolean }) {
  const cls = `btn ${p.unavailable ? "out" : "dk"}`;
  const cta = (<>{p.cta} <Icon name={p.unavailable ? "chevronRight" : "arrowRight"} size={14} /></>);

  return (
    <article className={`pc ${p.unavailable ? "na" : p.category}`}>
      <div className="pch">
        <i className="pci"><Icon name={p.icon} size={16} /></i>
        <span className="pct">{categoryLabel(p.category)}</span>
        <b aria-hidden="true">{p.n}</b>
      </div>
      <div className="pcb">
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        {p.unavailable && (
          <p className="na-note"><Icon name="alert" size={13} /> A dedicated page is not currently available</p>
        )}
        <dl>
          <dt>For</dt><dd>{p.audience}</dd>
          <dt>Last reviewed</dt><dd>Shown once confirmed</dd>
        </dl>
        {preview ? <span className={cls}>{cta}</span> : <Link className={cls} href={p.href}>{cta}</Link>}
      </div>
    </article>
  );
}
