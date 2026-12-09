"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const topics = [
  "All topics",
  "Company news",
  "Network & service",
  "Products",
  "Community",
  "Business",
] as const;

const years = ["Any year", "2026", "2025"] as const;

export default function SearchNewsSection() {
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("All topics");
  const [selectedYear, setSelectedYear] = useState<string>("Any year");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasSearched(true);
  };

  return (
    <section className="mx-auto flex w-full max-w-[1248px] flex-col gap-7 px-6 py-[50px]">
      {/* Header */}
      <div className="flex flex-col gap-[9px]">
        <p className="flex items-center gap-3">
          <span
            className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            03
          </span>
          <span
            className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Find a story
          </span>
        </p>

        <h2
          className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Search <span className="text-[#A3237D]">news</span>
        </h2>

        <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
          Try it — results only ever show real, published articles.
        </p>
      </div>

      {/* Split Search Box + Results Card */}
      <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#E6E1D6] lg:grid-cols-[644px_1fr]">
        {/* Left Search Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2 bg-[#ECECEC] p-7"
        >
          <label
            htmlFor="nzq"
            className="text-[14px] font-extrabold text-[#0A1446]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Search news
          </label>

          <input
            id="nzq"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search headlines or keywords..."
            className="h-[50px] w-full rounded-[14px] border border-[#D9D3C7] bg-[#FFFEFB] px-[14px] text-[15px] text-[#0A1446] placeholder:text-[#5A6283]/70 focus:border-[#E0127C] focus:outline-none"
          />

          {/* Topic Filter Pills */}
          <div
            role="group"
            aria-label="Topic"
            className="flex flex-wrap gap-2 pt-2"
          >
            {topics.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedTopic(topic)}
                  className={`cursor-pointer rounded-full border px-[15px] pb-[11px] pt-[10px] text-[13px] font-bold transition ${
                    active
                      ? "border-[#0A1446] bg-[#0A1446] text-white"
                      : "border-[#E6E1D6] bg-white text-[#3E4466] hover:border-[#C9C2B3]"
                  }`}
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          <label
            htmlFor="nzy"
            className="pt-2 text-[14px] font-extrabold text-[#0A1446]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Year
          </label>

          <select
            id="nzy"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="h-[50px] w-full rounded-[14px] border border-[#D9D3C7] bg-[#FFFEFB] px-[18px] text-[15px] font-medium text-[#0A1446] focus:border-[#E0127C] focus:outline-none"
          >
            {years.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          <div className="pt-[10px]">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center rounded-full px-[26px] py-[15px] text-[15px] font-bold text-white transition hover:brightness-110"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                background:
                  "linear-gradient(90deg, #E0127C 0%, #7B3FE4 100%)",
              }}
            >
              Search news
            </button>
          </div>
        </form>

        {/* Right Results Card */}
        <div
          aria-live="polite"
          className="relative flex min-h-[340px] flex-col justify-center overflow-hidden bg-[#0A1446] p-7 text-white lg:min-h-[413px]"
        >
          {/* Background magnifying glass photo */}
          <Image
            src="/Images/footer-news-news/search-results-bg.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 556px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/45"
          />

          {/* Watermark SVG */}
          <Image
            src="/Images/footer-news-news/icons/search-results-watermark.svg"
            alt=""
            width={220}
            height={220}
            className="pointer-events-none absolute -bottom-2 -right-2 h-[220px] w-[220px] opacity-90"
          />

          <div className="relative z-10 flex max-w-[394px] flex-col">
            <p
              className="pb-px text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#FF9CCB]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Results
            </p>

            <h3
              className="pb-2 pt-1.5 text-[32px] font-extrabold leading-[1.12] tracking-[-0.0064em] text-white sm:text-[36px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {hasSearched ? "0 news stories found" : "Search for a story"}
            </h3>

            <p className="text-[14px] leading-[22.4px] text-white/88">
              {hasSearched
                ? `No published NEWS articles match${
                    query.trim() ? ` “${query.trim()}”` : ""
                  } (${selectedTopic}, ${selectedYear}). Only real, published stories appear here.`
                : "Results will show the type, date and desk for every article."}
            </p>

            <div className="pt-3">
              <Link
                href="/blogs-news"
                className="inline-flex items-center gap-2 text-[14px] font-bold text-[#FF9CCB] underline underline-offset-2 transition hover:text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                <span>Browse Blogs &amp; News</span>
                <Image
                  src="/Images/footer-news-news/icons/link-arrow-pink.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
