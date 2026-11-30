"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "virtual-numbers-faqs",
  step: "07",
  eyebrow: "QUESTIONS",
  headingPrefix: "Virtual Numbers ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "what-is-a-virtual-number",
    question: "What is a virtual number?",
    answer:
      "A virtual number is a business telephone number that routes calls to supported destinations — such as an office phone, mobile or voicemail — based on how your service is configured.",
  },
  {
    id: "can-i-choose-an-area-code",
    question: "Can I choose an area code?",
    answer:
      "Number options include geographic, non-geographic and freephone formats, subject to availability by type, area code and quantity when checked for your requirements.",
  },
  {
    id: "can-i-keep-an-existing-number",
    question: "Can I keep an existing number?",
    answer:
      "Moving an existing number may be possible after eligibility, authority and dependency checks with your current provider. Please do not cancel your current service early.",
  },
  {
    id: "how-much-does-it-cost",
    question: "How much does it cost?",
    answer:
      "No prices are assumed upfront — a verified quote sets out every relevant charge, including rental, set-up, usage and forwarding, before you commit.",
  },
  {
    id: "can-i-make-emergency-calls",
    question: "Can I make emergency calls?",
    answer:
      "Emergency calling capability depends on your setup, power and internet connectivity, and location details. Do not rely on inbound-only virtual numbers for emergency calls.",
  },
  {
    id: "can-it-receive-texts",
    question: "Can it receive texts?",
    answer:
      "SMS capability is not assumed automatically for every number and is confirmed against your specific number and service configuration.",
  },
] as const;

export default function VirtualNumbersFaqsSection() {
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
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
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
