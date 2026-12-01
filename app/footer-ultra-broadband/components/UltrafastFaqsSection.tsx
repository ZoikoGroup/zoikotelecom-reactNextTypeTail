"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "ultrafast-faqs",
  step: "04",
  eyebrow: "QUESTIONS",
  headingPrefix: "Ultrafast ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "what-is-ultrafast-broadband",
    question: "What is ultrafast broadband?",
    answer:
      "Ultrafast broadband is a speed category—commonly 300 Mbit/s or more—rather than a cable type on its own. Actual speeds at your property depend on infrastructure, line or fibre reach, and your setup.",
  },
  {
    id: "is-it-the-same-as-full-fibre",
    question: "Is it the same as full fibre?",
    answer:
      "Not necessarily. Full fibre describes fibre running all the way to your home, while ultrafast describes a speed band. Depending on local infrastructure, ultrafast speeds may be delivered over fibre or other eligible access technologies.",
  },
  {
    id: "do-i-need-ultrafast",
    question: "Do I need ultrafast?",
    answer:
      "It can help if several people are online at once or if you frequently run large downloads, uploads, or high-resolution streams. Lighter everyday browsing and calls may be well served by lower tiers—upload and latency matter too.",
  },
  {
    id: "will-it-improve-wi-fi",
    question: "Will it improve Wi-Fi?",
    answer:
      "Higher line speeds do not automatically fix weak indoor Wi-Fi coverage. Router placement, home layout, walls, interference, and wired Ethernet vs. wireless connections all affect what each device experiences.",
  },
  {
    id: "can-i-order-online",
    question: "Can I order online?",
    answer:
      "Online plan listings and address checking aren’t ready on this page yet. Every cost—monthly stages, one-off fees, and any price change dates—will be shown clearly before you agree.",
  },
  {
    id: "what-about-installation-or-switching",
    question: "What about installation or switching?",
    answer:
      "Requirements depend on your property, current contract, exit fees, and existing services—check costs, permissions, and any phone or care-alarm needs first before switching or booking installation.",
  },
] as const;

export default function UltrafastFaqsSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Left-aligned section header */}
        <div>
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
            {sectionContent.headingPrefix}
            <span className="italic text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>
        </div>

        {/* Two-column expandable FAQ grid */}
        <div className="mt-7 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {faqItems.map((item) => {
            const isOpen = Boolean(openIds[item.id]);

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#e7eaf3] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition hover:border-[#d5dbea]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-[13.5px] font-bold leading-snug text-[#0c1438]">
                    {item.question}
                  </span>

                  <Plus
                    className={`h-4 w-4 shrink-0 stroke-[2.2] text-[#e11d74] transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#f1f3f9] px-5 py-3.5 text-[12px] leading-[1.6] text-[#4b5563]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
