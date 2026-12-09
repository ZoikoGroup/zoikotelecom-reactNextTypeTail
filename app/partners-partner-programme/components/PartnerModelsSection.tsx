"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon, type IconName } from "./icons";

const LABELS = ["Customer relationship", "Contracting", "Billing", "Support", "Your reward"];
const AGREEMENT = "Set out only in an approved agreement";
const MODELS: { name: string; icon: IconName; title: string; desc: string; rows: string[] }[] = [
  { name: "Referral", icon: "userPlus", title: "Referral partner", desc: "You introduce customers to Zoiko. Zoiko takes it from there.",
    rows: ["Zoiko, after your introduction", "Customer contracts with Zoiko", "Zoiko bills the customer", "Zoiko supports the customer", AGREEMENT] },
  { name: "Reseller", icon: "users", title: "Reseller partner", desc: "You sell Zoiko services to your own customers within the roles your agreement sets.",
    rows: ["You, within agreed roles", "Set by agreement", "Set by agreement", "Shared, as agreed", AGREEMENT] },
  { name: "Agent", icon: "briefcase", title: "Agent partner", desc: "You act on Zoiko’s behalf to find and represent customers.",
    rows: ["Shared, as agreed", "Customer contracts with Zoiko", "Zoiko bills the customer", "Zoiko supports the customer", AGREEMENT] },
  { name: "Technology partner", icon: "cpu", title: "Technology partner", desc: "You integrate or build on Zoiko services. A fit review comes first, on a separate route.",
    rows: ["Shared, after fit review", "Set by agreement", "Set by agreement", "Technical support, as agreed", AGREEMENT] },
];

export default function PartnerModelsSection() {
  const [active, setActive] = useState(0);
  const m = MODELS[active];
  return (
    <section id="models">
      <div className="w">
        <div className="sh">
          <i><em>01</em>Partner models</i>
          <h2>Which model <span className="grad">fits you?</span></h2>
          <p>Each model shares responsibilities differently. Exact terms are always set out in an approved agreement.</p>
        </div>
        <div className="tabs" role="tablist">
          {MODELS.map((x, i) => (
            <button key={x.name} role="tab" className="tab" aria-selected={i === active} onClick={() => setActive(i)}>
              <Icon name={x.icon} size={16} />{x.name}
            </button>
          ))}
        </div>
        <div className="pnl" role="tabpanel">
          <div>
            <span className="tag">Example model</span>
            <h3>{m.title}</h3>
            <p>{m.desc}</p>
            <Link className="lk" href="#apply">Apply as {/^[AEIOU]/i.test(m.name) ? "an" : "a"} {m.name.toLowerCase()} <Icon name="chevronRight" size={14} /></Link>
          </div>
          <div>
            {LABELS.map((l, i) => (
              <div className="row" key={l}><b>{l}</b><span>{m.rows[i]}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
