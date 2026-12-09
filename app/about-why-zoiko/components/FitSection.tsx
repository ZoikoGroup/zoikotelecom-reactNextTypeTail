"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./icons";
import { AUDIENCES, IMG } from "./why-zoiko-data";

export default function FitSection() {
  const [active, setActive] = useState<(typeof AUDIENCES)[number]["id"]>("home");
  const a = AUDIENCES.find((x) => x.id === active) ?? AUDIENCES[0];

  return (
    <section id="fit" aria-labelledby="awz-01">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>01</em>Who it’s for</i>
          <h2 id="awz-01">Choose <span className="hl">your fit</span></h2>
        </div>

        <div className="aud" role="tablist" aria-label="Who it’s for">
          {AUDIENCES.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`fit-tab-${x.id}`}
              aria-selected={x.id === active}
              aria-controls="fit-panel"
              onClick={() => setActive(x.id)}
              style={{ backgroundImage: `url('${IMG}/${x.img}.webp')` }}
            >
              <small>{x.kicker}</small>
              <b>{x.name}</b>
            </button>
          ))}
        </div>

        <div className="fitp" id="fit-panel" role="tabpanel" aria-labelledby={`fit-tab-${a.id}`}>
          <div>
            <h3>{a.heading}</h3>
            <ul className="svc">
              {a.services.map((s) => (
                <li key={s.label}>
                  <Link href={s.href}>
                    <i className={`ic t-${s.tone}`}><Icon name={s.icon} size={16} /></i>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="gtk">
            <b>Good to know</b>
            <ul className="cl">
              {a.notes.map((n) => (
                <li key={n}><Icon name="check" size={14} />{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
