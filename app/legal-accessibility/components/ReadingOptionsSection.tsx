"use client";

import Image from "next/image";
import { useReadingPrefs, DEFAULT_PREFS, type Prefs } from "./ReadingPrefs";

type Group<K extends keyof Prefs = keyof Prefs> = { key: K; label: string; options: { value: Prefs[K]; label: string }[] };

const GROUPS: Group[] = [
  { key: "text", label: "Text size", options: [{ value: "standard", label: "Standard" }, { value: "larger", label: "Larger" }, { value: "largest", label: "Largest" }] },
  { key: "contrast", label: "Contrast", options: [{ value: "standard", label: "Standard" }, { value: "higher", label: "Higher" }] },
  { key: "spacing", label: "Line spacing", options: [{ value: "standard", label: "Standard" }, { value: "wider", label: "Wider" }] },
  { key: "motion", label: "Motion", options: [{ value: "on", label: "On" }, { value: "reduced", label: "Reduced" }] },
];

export default function ReadingOptionsSection() {
  const { prefs, set, reset } = useReadingPrefs();
  const changed = (Object.keys(DEFAULT_PREFS) as (keyof Prefs)[]).some((k) => prefs[k] !== DEFAULT_PREFS[k]);

  return (
    <section className="ro-wrap" id="reading-options" aria-labelledby="ro-title">
      <div className="w">
        <div className="ro">
          <div className="ro-info">
            <Image src="/Images/legal-accessibility/reading-options.webp" alt="Hands gesturing beside an open laptop" width={444} height={191} />
            <span className="now">Works now on this page</span>
            <h2 id="ro-title">Make this page easier to read</h2>
            <p>Change how this page looks. Your browser and device settings also let you do this on every website.</p>
            <button type="button" className="reset" onClick={reset} disabled={!changed}>Reset options</button>
          </div>
          <div className="ro-opts">
            {GROUPS.map((g) => (
              <div key={g.key} role="group" aria-labelledby={`ro-${g.key}`}>
                <h3 id={`ro-${g.key}`}>{g.label}</h3>
                <div className="ro-btns">
                  {g.options.map((o) => (
                    <button key={o.value} type="button" aria-pressed={prefs[g.key] === o.value}
                      onClick={() => set(g.key, o.value as never)}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
