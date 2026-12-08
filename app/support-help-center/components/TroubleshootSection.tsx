"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { Icon } from "./icons";

type Step = { title: string; text: string; warning?: string };

const GUIDES: Record<"broadband" | "mobile", { label: string; steps: Step[] }> = {
  broadband: {
    label: "Broadband",
    steps: [
      { title: "Check the lights on your equipment", text: "Look at your router (and the fibre box, if you have one) for any warning lights." },
      { title: "Check cables and power", text: "Make sure cables are firmly plugged in and the power is on." },
      {
        title: "Restart your router",
        text: "Switch it off, wait a short time, then switch it back on. Give it a few minutes to reconnect.",
        warning: "Don’t use a reset button or pinhole unless support asks — a full reset can wipe your settings.",
      },
      { title: "Try a wired connection", text: "If it works on a cable but not Wi-Fi, the issue is likely your Wi-Fi, not the line." },
      { title: "Still not working?", text: "Contact support with what you’ve tried and which lights you can see." },
    ],
  },
  mobile: {
    label: "Mobile & eSIM",
    steps: [
      { title: "Check signal and airplane mode", text: "Make sure airplane mode is off and look at the signal bars at the top of your screen." },
      { title: "Restart your phone", text: "Switch it off fully, wait a moment, then switch it back on." },
      { title: "Check mobile data settings", text: "Make sure mobile data is on — and roaming too, if you’re abroad." },
      {
        title: "Check your SIM or eSIM is active",
        text: "In your phone’s settings, check the Zoiko line is switched on and selected for calls and data.",
        warning: "Don’t delete your eSIM unless support asks — you may need a new one to get it back.",
      },
      { title: "Still not working?", text: "Contact support with your device model and what you’ve tried." },
    ],
  },
};

type Tab = keyof typeof GUIDES;
const TABS = Object.keys(GUIDES) as Tab[];

function Steps({ steps }: { steps: Step[] }) {
  const [done, setDone] = useState<boolean[]>(() => steps.map(() => false));
  const count = done.filter(Boolean).length;

  return (
    <>
      <ol className="stp">
        {steps.map((s, i) => (
          <li key={s.title} className={done[i] ? "done" : undefined}>
            <label>
              <input
                type="checkbox"
                checked={done[i]}
                onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                aria-label={`Mark “${s.title}” as tried`}
              />
              <div>
                <b>{s.title}</b>
                <span>{s.text}</span>
                {s.warning && (
                  <p className="warn"><Icon name="alert" size={14} /> {s.warning}</p>
                )}
              </div>
            </label>
          </li>
        ))}
      </ol>
      <p className="prog" aria-live="polite">
        {count} of {steps.length} steps tried — tick them off as you go, so you can tell us what you’ve done.
      </p>
    </>
  );
}

export default function TroubleshootSection() {
  const [tab, setTab] = useState<Tab>("broadband");

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = TABS[(TABS.indexOf(tab) + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length];
    setTab(next);
    document.getElementById(`ts-tab-${next}`)?.focus();
  };

  return (
    <section id="troubleshoot">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>02</em>Guided troubleshooting</i>
          <h2>Fix it <span className="grad">step by step</span></h2>
          <p>Safe checks first. Follow only steps that match your service and device.</p>
        </div>

        <div className="tabs" role="tablist" aria-label="Choose your service">
          {TABS.map((t) => (
            <button
              key={t}
              id={`ts-tab-${t}`}
              type="button"
              role="tab"
              className="tab"
              aria-selected={tab === t}
              aria-controls="ts-panel"
              tabIndex={tab === t ? 0 : -1}
              onClick={() => setTab(t)}
              onKeyDown={onKey}
            >
              {GUIDES[t].label}
            </button>
          ))}
        </div>

        <div className="ts">
          <div id="ts-panel" role="tabpanel" aria-labelledby={`ts-tab-${tab}`}>
            {/* key resets ticked steps when switching service */}
            <Steps key={tab} steps={GUIDES[tab].steps} />
          </div>
          <aside className="person">
            <Image
              src="/Images/support-help-centre/troubleshoot-router.webp"
              alt="Network cables plugged into a router"
              width={511}
              height={170}
            />
            <div>
              <h3>Need a person?</h3>
              <p>Tell us your equipment and which lights you see. We won’t ask for your Wi-Fi password.</p>
              <Link className="lk" href="/contact">
                Contact support <Icon name="chevronRight" size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
