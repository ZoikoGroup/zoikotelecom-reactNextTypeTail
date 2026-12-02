"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "mobile-phones-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "Mobile Phones ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "does-zoiko-sell-online"
    | "buy-without-mobile-plan"
    | "difference-phone-plan-and-sim-only"
    | "will-esim-and-5g-work-on-any-phone"
    | "can-i-trade-in-old-phone"
    | "how-do-i-ask-about-availability";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "does-zoiko-sell-online",
    question: "Does Zoiko currently sell mobile phones online?",
    answer:
      "Our online phone shop isn’t live yet, so models, live stock levels and prices aren’t shown on this page. You can use this page to understand your options and then ask us what’s currently available.",
  },
  {
    id: "buy-without-mobile-plan",
    question: "Can I buy a phone without a mobile plan?",
    answer:
      "Handset deals and SIM-only plans are different ways to structure device and airtime costs. Ask our team when enquiring what purchase options and terms are currently available for the model you want.",
  },
  {
    id: "difference-phone-plan-and-sim-only",
    question: "What’s the difference between a phone plan and SIM-only?",
    answer:
      "A SIM-only plan provides mobile airtime and data without a new phone, whereas a handset deal involves device costs alongside an airtime plan. Before you agree, device and airtime elements, contract terms, full-term totals and any price changes are set out clearly.",
  },
  {
    id: "will-esim-and-5g-work-on-any-phone",
    question: "Will eSIM and 5G work on any phone?",
    answer:
      "No. Compatibility depends on the exact phone model, the specific plan and network coverage where you are. For example, eSIM requires both an eligible phone and an eligible plan, and 4G Calling or accessibility support varies by model.",
  },
  {
    id: "can-i-trade-in-old-phone",
    question: "Can I trade in my old phone?",
    answer:
      "Trade-in and upgrade options aren’t live online on this page, and you shouldn’t rely on any trade-in value until you receive a written offer based on your exact phone and its condition.",
  },
  {
    id: "how-do-i-ask-about-availability",
    question: "How do I ask about phone availability?",
    answer:
      "Choose Personal or Business in the enquiry section, share the features, purchase format and any accessibility needs you have—and never include card details, passwords or ID documents in a general enquiry.",
  },
] as const;

export default function MobilePhonesFaqsSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: FaqItem["id"]) => {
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
