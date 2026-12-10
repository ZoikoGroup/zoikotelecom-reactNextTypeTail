"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { IMG, SERVICES, type ServiceId } from "./network-data";

export default function ServicesSection() {
  const [active, setActive] = useState<ServiceId>("mobile");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = SERVICES.find((x) => x.id === active) ?? SERVICES[0];

  /** Arrow-key navigation between tabs (WAI-ARIA tabs pattern). */
  function onKey(e: KeyboardEvent, i: number) {
    const n = SERVICES.length;
    const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const j = (next + n) % n;
    setActive(SERVICES[j].id);
    tabs.current[j]?.focus();
  }

  return (
    <section className="svcs" aria-labelledby="aon-02">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>02</em>By service</i>
          <h2 id="aon-02">How each service <span className="hl">reaches you</span></h2>
          <p>Choose a service to see how it connects, how to check it, and what can affect it.</p>
        </div>
        <div className="sv">
          <div className="tabs" role="tablist" aria-label="Services" aria-orientation="vertical">
            {SERVICES.map((t, i) => (
              <button key={t.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab"
                id={`aon-tab-${t.id}`} aria-controls="aon-panel" aria-selected={t.id === active}
                tabIndex={t.id === active ? 0 : -1} className={`t-${t.tone}`}
                onClick={() => setActive(t.id)} onKeyDown={(e) => onKey(e, i)}>
                <i className="ic"><Icon name={t.icon} size={16} /></i>
                {t.tab}
              </button>
            ))}
          </div>
          <div className="panel" role="tabpanel" id="aon-panel" aria-labelledby={`aon-tab-${s.id}`}>
            <div className="pim">
              <Image key={s.img} src={`${IMG}/${s.img}.webp`} alt="" fill sizes="(max-width: 900px) 100vw, 420px" />
            </div>
            <div className="pbody">
              <small className="kk">{s.tab}</small>
              <h3>{s.title}</h3>
              <dl>
                <dt>How it connects</dt>
                <dd>{s.connects}</dd>
                <dt>How to check</dt>
                <dd>{s.check}</dd>
                <dt>What can affect it</dt>
                <dd>{s.affects}</dd>
              </dl>
              <Link className="btn pk glow sm" href={s.cta.href}>
                {s.cta.label} <Icon name="chevronRight" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
