"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import SectionHead from "./SectionHead";
import { Icon } from "./icons";
import { SUPPLY_AREAS } from "./supply-chain-data";

export default function SupplyChainSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const a = SUPPLY_AREAS[active];

  /** Arrow / Home / End keys move between tabs (WAI-ARIA tabs pattern). */
  const onKey = (e: KeyboardEvent) => {
    const n = SUPPLY_AREAS.length;
    const next = { ArrowRight: (active + 1) % n, ArrowLeft: (active - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="supply-chain" aria-labelledby="ms-03">
      <div className="w">
        <SectionHead n="03" label="Supply chain" id="ms-03" title="Where risk" hl="can arise"
          intro="Choose an area to see why it matters. These are example categories — not a list of our suppliers." />
        <div className="sc">
          <div className="sc-tabs" role="tablist" aria-label="Supply chain areas" onKeyDown={onKey}>
            {SUPPLY_AREAS.map((s, i) => (
              <button key={s.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab"
                id={`sc-tab-${s.id}`} aria-controls="sc-panel" aria-selected={i === active} tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)} style={{ ["--c" as string]: s.color }}>
                <i><Icon name={s.icon} size={22} /></i>
                <span>{s.label}</span>
              </button>
            ))}
          </div>
          <div className="sc-panel" id="sc-panel" role="tabpanel" aria-labelledby={`sc-tab-${a.id}`}>
            <div>
              <h3>{a.label} — why it matters</h3>
              <p>{a.why}</p>
            </div>
            <div>
              <h3>What we’d look at</h3>
              <p>{a.look}</p>
            </div>
            <span className="pill am"><i />Scope being confirmed</span>
          </div>
        </div>
      </div>
    </section>
  );
}
