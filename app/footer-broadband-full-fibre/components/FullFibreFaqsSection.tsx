"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "full-fibre-faqs",
  step: "04",
  eyebrow: "QUESTIONS",
  headingPrefix: "Full Fibre ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "what-is-full-fibre",
    question: "What is full fibre?",
    answer:
      "Full fibre (FTTP) runs fibre optic cables from the exchange all the way into your home, rather than stopping at a street cabinet and using copper for the final stretch.",
  },
  {
    id: "is-full-fibre-the-same-as-ultrafast",
    question: "Is full fibre the same as ultrafast?",
    answer:
      "No. Full fibre refers to the cable type reaching your property, whereas ultrafast is a speed category—commonly 300 Mbit/s or more.",
  },
  {
    id: "can-i-get-it-at-my-address",
    question: "Can I get it at my address?",
    answer:
      "Availability depends on your exact property, flat, or unit. Online postcode checking isn’t live on this page yet, so check directly with our team before ordering.",
  },
  {
    id: "do-i-need-an-engineer",
    question: "Do I need an engineer?",
    answer:
      "If your property already has an active ONT fibre box on the wall, you may not need an engineer visit. Otherwise, a survey or engineer installation may be required.",
  },
  {
    id: "will-wi-fi-match-the-advertised-line-speed",
    question: "Will Wi-Fi match the advertised line speed?",
    answer:
      "Not always. Line speed estimates apply to the connection reaching your router, while wireless Wi-Fi speeds vary depending on your equipment, distance, and walls.",
  },
  {
    id: "what-happens-to-my-phone-when-i-switch",
    question: "What happens to my phone when I switch?",
    answer:
      "If you rely on a landline phone or a telecare alarm device, let our team know before switching so we can check compatibility and service continuity with you.",
  },
] as const;

export default function FullFibreFaqsSection() {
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
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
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
            <span className="text-[#b81d78]">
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
