"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import { Icon } from "./icons";
import PolicyCard from "./PolicyCard";
import { CATEGORIES, POLICIES, type CategoryId } from "./policies-data";

const norm = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ").trim();

export default function PolicyFinder() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const countRef = useRef<HTMLParagraphElement>(null);
  const hintId = useId();

  const results = useMemo(() => {
    const q = norm(query);
    return POLICIES.filter(
      (p) => (cat === "all" || p.category === cat) && (!q || norm(`${p.title} ${p.text} ${p.topics}`).includes(q)),
    );
  }, [query, cat]);

  const clear = () => { setQuery(""); setCat("all"); };
  const filters = [
    { id: "all" as const, label: "All policies", count: POLICIES.length },
    ...CATEGORIES.map((c) => ({ ...c, count: POLICIES.filter((p) => p.category === c.id).length })),
  ];

  return (
    <section id="policies">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>01</em>Find a policy</i>
          <h2>Our public <span className="grad">policies</span></h2>
          <p>Search by name or topic, or browse by category.</p>
        </div>

        <div className="finder">
          <form role="search" onSubmit={(e) => { e.preventDefault(); countRef.current?.focus(); }}>
            <label htmlFor="zp-q">Search policies</label>
            <div className="frow">
              <div className="fin">
                <Icon name="search" size={15} />
                <input id="zp-q" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                  aria-describedby={hintId} autoComplete="off" />
              </div>
              <button type="submit" className="btn nv">Search</button>
              <button type="button" className="btn lt" onClick={clear}>Clear</button>
            </div>
            <p className="fhint" id={hintId}>Policy names and topics only — e.g. “cookies” or “suppliers”.</p>
          </form>

          <small className="flbl" id="zp-cats">Categories</small>
          <div className="fcats" role="group" aria-labelledby="zp-cats">
            {filters.map((f) => (
              <button key={f.id} type="button" aria-pressed={cat === f.id} onClick={() => setCat(f.id)}>
                {f.label}<span>{f.count}</span>
              </button>
            ))}
          </div>

          <div className="fhelp">
            <i><Icon name="headphones" size={14} /></i>
            <div><b>Can’t find it?</b><Link href="/contact">Ask Contact Support</Link></div>
          </div>
        </div>

        <p className="count" ref={countRef} tabIndex={-1} aria-live="polite">
          {results.length} {results.length === 1 ? "policy" : "policies"}
        </p>
        {results.length ? (
          <div className="grid">
            {results.map((p) => <PolicyCard key={p.n} p={p} />)}
          </div>
        ) : (
          <div className="empty">
            <p>No policies match “{query}”. Try another word, or <Link href="/contact">ask Contact Support</Link>.</p>
            <button type="button" className="btn lt" onClick={clear}>Show all policies</button>
          </div>
        )}
      </div>
    </section>
  );
}
