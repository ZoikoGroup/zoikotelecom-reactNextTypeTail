"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "broadband-plans-faqs",
  step: "05",
  eyebrow: "QUESTIONS",
  headingPrefix: "Broadband Plans ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "can-i-get-broadband-at-my-address",
    question: "Can I get broadband at my address?",
    answer:
      "Availability depends on your exact property, flat, or unit and local network infrastructure. Online availability checking isn’t live on this page yet, so talk to our team to check your address.",
  },
  {
    id: "what-is-full-fibre",
    question: "What is full fibre?",
    answer:
      "Full fibre (FTTP) runs fibre-optic cable from the exchange all the way into your property, rather than stopping at a street cabinet and using copper for part of the route.",
  },
  {
    id: "how-fast-will-my-broadband-be",
    question: "How fast will my broadband be?",
    answer:
      "Actual speeds depend on the connection technology at your address, line or fibre reach, and how you connect—such as wired Ethernet versus Wi-Fi, where equipment, distance, and walls matter.",
  },
  {
    id: "how-much-will-i-pay",
    question: "How much will I pay?",
    answer:
      "Plan pricing is not published as a live checkout here yet. When available, every offer will clearly show monthly price stages with dates, VAT, any one-off fees, equipment details, and post-term pricing.",
  },
  {
    id: "can-i-switch-from-another-provider",
    question: "Can I switch from another provider?",
    answer:
      "Switching options depend on your current provider, contract terms, and any exit fees or phone/telecare dependencies—check those details first before committing.",
  },
  {
    id: "can-i-book-installation-now",
    question: "Can I book installation now?",
    answer:
      "Installation dates and engineer visits are only confirmed through a verified order once availability and property requirements—such as an existing ONT, survey, or engineer visit—are checked.",
  },
] as const;

export default function BroadbandPlansFaqsSection() {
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
