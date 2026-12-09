"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import SectionHead from "./SectionHead";
import { Icon } from "./icons";
import { RELEASES, TOPICS } from "./releases-data";

const YEARS = [...new Set(RELEASES.map((r) => r.date.slice(0, 4)))];
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function EmptyArt() {
  return (
    <svg className="empty-art" width="160" height="140" viewBox="0 0 160 140" aria-hidden="true">
      <rect x="10" y="20" width="90" height="110" rx="8" fill="#f1f3f9" stroke="#c9cfe2" strokeWidth="3" />
      <rect x="30" y="6" width="100" height="112" rx="8" fill="#f6f7fb" stroke="#c9cfe2" strokeWidth="3" />
      <path d="M46 30h66M46 44h48M46 58h58M46 72h38" stroke="#dde3f0" strokeWidth="7" strokeLinecap="round" />
      <circle cx="130" cy="110" r="30" fill="#0a1446" />
      <path d="M116 110h28" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export default function ArchiveSection() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("");
  const [year, setYear] = useState("");
  const [applied, setApplied] = useState({ q: "", topic: "", year: "" });

  const results = RELEASES.filter((r) =>
    (!applied.q || `${r.title} ${r.summary}`.toLowerCase().includes(applied.q.toLowerCase())) &&
    (!applied.topic || r.topic === applied.topic) &&
    (!applied.year || r.date.startsWith(applied.year)));

  const onSubmit = (e: FormEvent) => { e.preventDefault(); setApplied({ q: q.trim(), topic, year }); };
  const onClear = () => { setQ(""); setTopic(""); setYear(""); setApplied({ q: "", topic: "", year: "" }); };

  return (
    <section id="archive" aria-labelledby="pr-01">
      <div className="w">
        <SectionHead n="01" label="Archive" id="pr-01" title="Release" hl="archive"
          intro="Search official releases. Counts only ever include approved, published statements." />
        <div className="ar">
          <form className="ar-form" onSubmit={onSubmit} role="search" aria-label="Search press releases">
            <label htmlFor="ar-q">Search releases</label>
            <input id="ar-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
            <label htmlFor="ar-topic">Topic</label>
            <select id="ar-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="">All topics</option>
              {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <label htmlFor="ar-year">Year</label>
            <select id="ar-year" value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="">Any year</option>
              {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            <div className="ar-btns">
              <button type="submit" className="go">Search</button>
              <button type="button" className="clr" onClick={onClear}>Clear</button>
            </div>
          </form>
          <div className="ar-res" aria-live="polite">
            {RELEASES.length === 0 ? (
              <div className="ar-empty">
                <EmptyArt />
                <small>0 releases published</small>
                <h3>No press releases yet</h3>
                <p>Official statements will be listed here, newest first, once they’re approved and published.</p>
                <Link className="btn pk glow" href="/blogs-news">Go to News <Icon name="chevronRight" size={16} /></Link>
              </div>
            ) : results.length === 0 ? (
              <div className="ar-empty">
                <small>0 of {RELEASES.length} releases</small>
                <h3>No releases match</h3>
                <p>Try a different search, topic or year.</p>
              </div>
            ) : (
              <>
                <small className="ar-count">{results.length} of {RELEASES.length} releases</small>
                <ul className="ar-list">
                  {results.map((r) => (
                    <li key={r.slug}>
                      <small>{fmt(r.date)} · {r.topic}</small>
                      <h3>{r.title}</h3>
                      <p>{r.summary}</p>
                      <span className="mut">Issued by {r.issuer}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
