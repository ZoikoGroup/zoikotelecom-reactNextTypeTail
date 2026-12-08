"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Icon } from "./icons";

type Entry = { section: string; title: string; text: string; href: string; keywords: string };

/** Everything this search can find — it only covers guidance on this page. */
const INDEX: Entry[] = [
  { section: "Categories", title: "Mobile", text: "SIMs, eSIM, calls and data.", href: "/help-center-faqs#esim-mobile", keywords: "sim esim phone calls data signal text" },
  { section: "Categories", title: "Broadband", text: "Connections, routers and Wi-Fi.", href: "/help-center-faqs#broadband-fibre", keywords: "wifi wi-fi router fibre internet slow" },
  { section: "Categories", title: "Business", text: "Help for business customers.", href: "/help-center-faqs#business-solutions", keywords: "company team business" },
  { section: "Categories", title: "Billing & payments", text: "Bills, charges and paying safely.", href: "/help-center-faqs#billing-payments", keywords: "bill charge payment pay direct debit" },
  { section: "Categories", title: "Account management", text: "Signing in and keeping it secure.", href: "/help-center-faqs#account-management", keywords: "account sign in login password details" },
  { section: "Categories", title: "General", text: "Everything else — and how to reach us.", href: "/help-center-faqs#general-questions", keywords: "contact general other" },
  { section: "Fix it step by step", title: "Broadband not working", text: "Check lights, cables, restart your router, try a wired connection.", href: "#troubleshoot", keywords: "router broadband wifi wi-fi lights cable restart no internet" },
  { section: "Fix it step by step", title: "Mobile or eSIM not working", text: "Check signal, restart, check airplane mode and eSIM settings.", href: "#troubleshoot", keywords: "esim sim mobile signal no service airplane data" },
  { section: "Billing", title: "Billing & payment help", text: "Common bill questions, paying safely and disputing a charge.", href: "#billing", keywords: "bill charge payment dispute scam" },
  { section: "Billing", title: "Billing words explained", text: "Plain-English meanings of the terms on your bill.", href: "/support-billing-payments", keywords: "bill words terms explained" },
  { section: "Account", title: "Signing in, safely", text: "Use the official MyZoiko sign-in page — never a link from a message.", href: "#signing-in", keywords: "sign in login myzoiko password recover access fraud takeover" },
  { section: "Service status", title: "Is there a known problem?", text: "Live service status is coming soon. Report a fault in the meantime.", href: "#service-status", keywords: "outage status fault down problem" },
  { section: "Complaints", title: "How to complain", text: "Make a formal complaint, get a reference and independent review.", href: "#complaints", keywords: "complaint complain adr ombudsman deadlock unhappy" },
  { section: "Extra support", title: "Help that works for you", text: "Text-based help, other formats and extra support.", href: "#extra-support", keywords: "accessibility extra support format vulnerable" },
  { section: "FAQs", title: "Help Centre FAQs", text: "Quick answers about using this Help Centre.", href: "#faqs", keywords: "faq question answer" },
];

const POPULAR = ["eSIM", "router", "bill", "complaint", "sign in"];

/** Long digit runs (card / account numbers) or password-like words should never be typed here. */
function looksSensitive(q: string) {
  return /\d{8,}/.test(q.replace(/[\s-]/g, "")) || /\b(password|passcode|pin|cvv)\b/i.test(q);
}

export default function HelpSearch() {
  const [q, setQ] = useState("");
  const id = useId();
  const term = q.trim().toLowerCase();
  const sensitive = looksSensitive(q);

  const results = useMemo(() => {
    if (!term || sensitive) return [];
    const words = term.split(/\s+/);
    return INDEX.filter((e) => {
      const hay = `${e.title} ${e.text} ${e.keywords} ${e.section}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [term, sensitive]);

  return (
    <div className="srch">
      <div className="w">
        <p className="note">
          <Icon name="info" size={16} />
          <span>
            Site-wide search and live service status aren’t available yet. Search the guidance on this page, browse by
            category or contact support.
          </span>
        </p>
        <div className="sbox" id="search" role="search">
          <label htmlFor={id}>What do you need help with?</label>
          <div className="sin">
            <Icon name="search" size={18} />
            <input
              id={id}
              type="search"
              autoComplete="off"
              placeholder="Try “eSIM”, “bill” or “router”"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-describedby={`${id}-hint`}
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search">
                <Icon name="x" size={16} />
              </button>
            )}
          </div>
          <p className="shint" id={`${id}-hint`}>
            Searches the guides on this page only. Don’t type passwords, card numbers or personal details.
          </p>
          <div className="pop">
            Popular:
            {POPULAR.map((p) => (
              <button key={p} type="button" aria-pressed={term === p.toLowerCase()} onClick={() => setQ(p)}>
                {p}
              </button>
            ))}
          </div>

          {sensitive && (
            <p className="swarn" role="alert">
              <Icon name="alert" size={16} /> This looks like a number or password. Please remove it — we never need
              these to search.
            </p>
          )}

          {term && !sensitive && (
            <div className="sres" aria-live="polite">
              {results.length ? (
                results.map((r) => (
                  <Link key={r.title} href={r.href}>
                    <div>
                      <small>{r.section}</small>
                      <b>{r.title}</b>
                      <span>{r.text}</span>
                    </div>
                    <Icon name="chevronRight" size={16} className="go" />
                  </Link>
                ))
              ) : (
                <p className="sempty">
                  No guides match “{q.trim()}”. Try a different word, browse by category below or{" "}
                  <Link href="/contact"><u>contact support</u></Link>.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
