"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import SectionHead from "./SectionHead";
import { Icon } from "./icons";
import { BLOGS_DATA } from "../../blogs-news/data/blogsData";

type Result = { slug: string; title: string; date: string };

export default function SearchSection() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[] | null>(null);
  const [searched, setSearched] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const term = q.trim().toLowerCase();
    if (!term) { setResults(null); setSearched(""); return; }
    setSearched(q.trim());
    setResults(BLOGS_DATA.filter((b) => `${b.title} ${b.category}`.toLowerCase().includes(term))
      .map((b) => ({ slug: b.slug, title: b.title, date: b.date })));
  };

  return (
    <section id="search" aria-labelledby="nb-04">
      <div className="w">
        <SectionHead n="04" label="Search" id="nb-04" title="Find an" hl="article" />
        <div className="se">
          <form className="se-form" role="search" aria-label="Search blog articles" onSubmit={onSubmit}>
            <label htmlFor="se-q">Search blog articles</label>
            <input id="se-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-describedby="se-hint" autoComplete="off" />
            <p id="se-hint">Searches titles and topics only.</p>
            <button type="submit">Search</button>
            <div className="se-res" aria-live="polite">
              {results && (results.length ? (
                <>
                  <p className="se-count">{results.length} {results.length === 1 ? "article" : "articles"} found for “{searched}”</p>
                  <ul>
                    {results.map((r) => (
                      <li key={r.slug}><Link href={`/blogs-news/${r.slug}`}>{r.title}</Link><span>{r.date}</span></li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="se-count">No articles found for “{searched}”. <Link href="/blogs-news">Browse all articles</Link></p>
              ))}
            </div>
          </form>
          <aside className="soon">
            <small>Coming soon</small>
            <h3>Search and topic pages</h3>
            <p>Once every article is reviewed and tagged, you’ll be able to search and filter here — with a count of real results.</p>
            <Link href="/blogs-news">Browse all articles <Icon name="arrowRight" size={15} /></Link>
            <svg className="soon-art" width="180" height="160" viewBox="0 0 180 160" aria-hidden="true">
              <rect x="8" y="6" width="116" height="150" rx="12" fill="none" stroke="#ffffff33" strokeWidth="6" />
              <path d="M30 40h60M30 64h48M30 88h56" stroke="#ffffff33" strokeWidth="6" strokeLinecap="round" />
              <circle cx="118" cy="88" r="32" fill="none" stroke="#f1c48c" strokeWidth="9" />
              <path d="m142 112 30 34" stroke="#f1c48c" strokeWidth="10" strokeLinecap="round" />
            </svg>
          </aside>
        </div>
      </div>
    </section>
  );
}
