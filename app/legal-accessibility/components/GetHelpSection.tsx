"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import SectionHead from "./SectionHead";
import { Icon, type IconName } from "./icons";

const REQUESTS: { id: string; label: string; icon: IconName; color: string; text: string; aside: string; tell: string[]; note: string }[] = [
  {
    id: "barrier", label: "Report a barrier", icon: "alert", color: "#e0127c",
    text: "Something on our website or in a service stops you doing what you need.",
    aside: "You don’t need to tell us about a disability or which device you use — only if it helps.",
    tell: ["Which page or service", "What you were trying to do", "What happened", "How you’d like us to reply"],
    note: "An online form isn’t live yet — please contact us.",
  },
  {
    id: "format", label: "Ask for another format", icon: "file", color: "#7b3fe4",
    text: "You need information from us — such as this page, a bill or a letter — in a format that works for you.",
    aside: "Tell us what works for you and we’ll let you know what we can provide.",
    tell: ["Which document or page", "The format you need", "How you’d like to receive it", "Any date you need it by"],
    note: "An online form isn’t live yet — please contact us.",
  },
  {
    id: "adjustment", label: "Ask for an adjustment", icon: "users", color: "#3d7bff",
    text: "A change to how we communicate with you or provide a service, so it works for you.",
    aside: "You don’t need to explain why — just tell us what would help.",
    tell: ["What’s getting in the way", "What change would help", "How you’d like us to contact you", "Whether it’s ongoing or one-off"],
    note: "An online form isn’t live yet — please contact us.",
  },
];

export default function GetHelpSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const r = REQUESTS[active];

  /** Arrow / Home / End keys move between tabs (WAI-ARIA tabs pattern). */
  const onKey = (e: KeyboardEvent) => {
    const n = REQUESTS.length;
    const next = { ArrowRight: (active + 1) % n, ArrowLeft: (active - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="help" id="help" aria-labelledby="ac-03">
      <div className="w">
        <SectionHead center n="03" label="Get help" id="ac-03" title="What do you" hl="need?"
          intro="Three different requests — choose the one that fits." />
        <div className="hp-tabs" role="tablist" aria-label="Type of request" onKeyDown={onKey}>
          {REQUESTS.map((q, i) => (
            <button key={q.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab"
              id={`hp-tab-${q.id}`} aria-controls="hp-panel" aria-selected={i === active} tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}>
              <i style={{ background: q.color }}><Icon name={q.icon} size={18} /></i>
              {q.label}
            </button>
          ))}
        </div>
        <div className="hp-panel" id="hp-panel" role="tabpanel" aria-labelledby={`hp-tab-${r.id}`}>
          <div>
            <h3>{r.label}</h3>
            <p>{r.text}</p>
            <p className="mut">{r.aside}</p>
            <Link className="btn pk glow" href="/contact">
              Contact Support <Icon name="chevronRight" size={16} />
            </Link>
          </div>
          <div className="tell">
            <h4>What to tell us</h4>
            <ul className="cl">
              {r.tell.map((t) => <li key={t}><Icon name="check" size={15} />{t}</li>)}
            </ul>
            <p>{r.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
