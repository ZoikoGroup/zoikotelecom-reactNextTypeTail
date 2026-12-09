"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Icon } from "./icons";
import { getFit, IMG, WHAT, WHO, type WhatId, type WhoId } from "./why-zoiko-data";

export default function FitExplorer() {
  const [who, setWho] = useState<WhoId | null>(null);
  const [what, setWhat] = useState<WhatId | null>(null);
  const [shown, setShown] = useState<{ who: WhoId | null; what: WhatId } | null>(null);
  const [error, setError] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!what) return setError(true);
    setError(false);
    setShown({ who, what });
  }

  const fit = shown && getFit(shown.who, shown.what);

  return (
    <section id="explorer" aria-labelledby="awz-03">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>03</em>Service-fit explorer</i>
          <h2 id="awz-03">What are you <span className="hl">trying to connect?</span></h2>
          <p>No address or personal details needed.</p>
        </div>

        <div className="xp">
          <form onSubmit={submit} noValidate>
            <fieldset>
              <legend>I’m… <span>(optional)</span></legend>
              <div className="opts">
                {WHO.map((o) => (
                  <label key={o.id}>
                    <input type="radio" name="who" checked={who === o.id} onChange={() => setWho(o.id)} />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset aria-describedby={error ? "xp-err" : undefined}>
              <legend>I want to connect…</legend>
              <div className="opts">
                {WHAT.map((o) => (
                  <label key={o.id}>
                    <input type="radio" name="what" checked={what === o.id}
                      onChange={() => { setWhat(o.id); setError(false); }} />
                    {o.label}
                  </label>
                ))}
              </div>
              {error && <p className="err" id="xp-err" role="alert">Choose what you want to connect.</p>}
            </fieldset>
            <button className="btn pk glow" type="submit">Show me</button>
          </form>

          <div className="xr" style={{ backgroundImage: `url('${IMG}/explorer-panel.webp')` }} aria-live="polite">
            {fit ? (
              <div>
                <small>A good fit to look at</small>
                <h3>{fit.title}</h3>
                <p>{fit.body}</p>
                <p className="chk"><Icon name="info" size={14} /> {fit.check}</p>
                <div className="xl">
                  {fit.links.map((l) => (
                    <Link key={l.href} href={l.href}>{l.label} <Icon name="arrowRight" size={14} /></Link>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <small>A good place to start</small>
                <h3>Tell us what you want to connect</h3>
                <p>We’ll show what we offer and what to check — no prices or availability are promised here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
