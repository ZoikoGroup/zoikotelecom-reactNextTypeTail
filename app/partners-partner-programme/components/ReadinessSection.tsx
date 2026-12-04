"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "./icons";

const ITEMS = [
  ["Your company details", "Registered or trading name, type and website."],
  ["A named contact", "Someone authorised to apply for your company."],
  ["Which services interest you", "Mobile, broadband, voice, IoT, business or cloud."],
  ["Which model fits", "Referral, reseller, agent or technology."],
  ["Your compliance basics", "Privacy, fair-sales and anti-bribery practices — no documents needed yet."],
];

export default function ReadinessSection() {
  const [done, setDone] = useState<boolean[]>(ITEMS.map(() => false));
  const count = done.filter(Boolean).length;
  return (
    <section id="apply">
      <div className="w">
        <div className="sh l">
          <i><em>05</em>Get ready</i>
          <h2>Before you <span className="grad">apply</span></h2>
          <p>A quick checklist — no documents or uploads needed at this stage.</p>
        </div>
        <div className="rd">
          <div className="box">
            {ITEMS.map(([t, d], i) => (
              <label className="ci" key={t}>
                <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((v, j) => (j === i ? !v : v)))} />
                <div><b>{t}</b><span>{d}</span></div>
              </label>
            ))}
          </div>
          <div className="dk">
            <small>Readiness</small>
            <h3>Ready to apply?</h3>
            <div className="bar"><i style={{ width: `${count * 20}%` }} /></div>
            <div className="cnt">{count} of {ITEMS.length}</div>
            <p>Tick what you have ready. Nothing is saved or sent.</p>
            <div className="pv"><Icon name="lock" size={14} /> Your privacy notice is linked on the application. Partner news is separate, optional choice.</div>
            <Link className="btn pk" href="/become-a-partner">Start your application <Icon name="chevronRight" size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
