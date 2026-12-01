"use client";

import { useState } from "react";
import { ArrowUp, Clock, Upload, Wifi, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "speed-terms",
  step: "01",
  eyebrow: "SPEED TERMS",
  headingPrefix: "Four terms, ",
  headingAccent: "plainly explained",
  togglePrefix: "What it means",
} as const;

interface SpeedTermItem {
  id: "download" | "upload" | "latency" | "wired-vs-wifi";
  title: string;
  unitLabel: string;
  unitClass: string;
  explanation: string;
  icon: LucideIcon;
  iconBoxClass: string;
  iconClass: string;
}

const speedTerms: readonly SpeedTermItem[] = [
  {
    id: "download",
    title: "Download",
    unitLabel: "Mbit/s",
    unitClass: "text-[#2f6df6]",
    explanation:
      "How quickly data arrives at your household from the internet—such as streaming video, loading pages, or downloading large files.",
    icon: ArrowUp,
    iconBoxClass: "bg-[#e9effd]",
    iconClass: "text-[#2f6df6]",
  },
  {
    id: "upload",
    title: "Upload",
    unitLabel: "Mbit/s",
    unitClass: "text-[#7c3aed]",
    explanation:
      "How quickly data leaves your connection to go online—important for video calls, cloud backups, and sending large files.",
    icon: Upload,
    iconBoxClass: "bg-[#f2ebfc]",
    iconClass: "text-[#7c3aed]",
  },
  {
    id: "latency",
    title: "Latency",
    unitLabel: "ms",
    unitClass: "text-[#e1187d]",
    explanation:
      "The delay—measured in milliseconds—between sending a request and receiving a response, noticeable in live calls and interactive games.",
    icon: Clock,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#e1187d]",
  },
  {
    id: "wired-vs-wifi",
    title: "Wired vs Wi-Fi",
    unitLabel: "Your home setup",
    unitClass: "text-[#c02680]",
    explanation:
      "Ethernet cables connect directly with less interference, whereas Wi-Fi is wireless and can be affected by walls, distance, and nearby devices.",
    icon: Wifi,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#c02680]",
  },
] as const;

export default function FourTermsPlainlyExplainedSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleTerm = (id: SpeedTermItem["id"]) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Centered section header */}
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
            {sectionContent.headingPrefix}
            <span className="text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>
        </div>

        {/* Four-column speed term cards */}
        <div className="mt-7 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {speedTerms.map((term) => {
            const Icon = term.icon;
            const isOpen = Boolean(openIds[term.id]);

            return (
              <article
                key={term.id}
                className="flex flex-col rounded-[22px] border border-[#eaecf4] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition hover:border-[#d7dced]"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${term.iconBoxClass}`}
                >
                  <Icon
                    className={`h-4 w-4 stroke-[2.2] ${term.iconClass}`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-3.5 text-[13.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {term.title}
                </h3>

                <p
                  className={`mt-0.5 text-[10px] font-bold leading-snug ${term.unitClass}`}
                >
                  {term.unitLabel}
                </p>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleTerm(term.id)}
                  className="mt-3.5 inline-flex w-fit items-center gap-1 text-[10.5px] font-bold text-[#c81878] transition hover:underline"
                >
                  <span>{sectionContent.togglePrefix}</span>
                  <span
                    className={`inline-block transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-2.5 border-t border-[#f1f3f9] pt-2.5 text-[11px] leading-[1.55] text-[#4b5563]">
                    {term.explanation}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
