"use client";

import { useState } from "react";
import { Icon } from "./icons";
import { AREAS, AREA_CLS, CLAIMS, KINDS, type Area, type Kind } from "./claims-data";

function Filter<T extends string>({ label, options, value, onChange }: { label: string; options: T[]; value: T | "All"; onChange: (v: T | "All") => void }) {
  return (
    <div className="flt" role="group" aria-label={`Filter by ${label.toLowerCase()}`}>
      <span>{label}</span>
      {(["All", ...options] as (T | "All")[]).map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  );
}

export default function ClaimExplorer() {
  const [area, setArea] = useState<Area | "All">("All");
  const [kind, setKind] = useState<Kind | "All">("All");
  const shown = CLAIMS.filter((c) => (area === "All" || c.area === area) && (kind === "All" || c.kind === kind));

  return (
    <section className="tint" id="claims" aria-labelledby="esg-02">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>02</em>Our claims</i>
          <h2 id="esg-02">Explore <span className="hl">our commitments</span></h2>
          <p>Filter by area or by kind of claim.</p>
        </div>
        <Filter label="Area" options={AREAS} value={area} onChange={setArea} />
        <Filter label="Kind" options={KINDS.map((k) => k.kind)} value={kind} onChange={setKind} />
        <p className="count" role="status">{shown.length} {shown.length === 1 ? "claim" : "claims"} shown</p>
        {shown.length ? (
          <ul className="claims">
            {shown.map((c) => (
              <li key={c.title} className={AREA_CLS[c.area]}>
                <div className="badges">
                  <span className="ab">{c.area}</span>
                  <span className={`kb${c.kind === "Commitment" ? "" : " dk"}`}>{c.kind}</span>
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <small className="ev"><Icon name="file" size={15} />{c.evidence}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">No claims of this kind are published yet.</p>
        )}
      </div>
    </section>
  );
}
