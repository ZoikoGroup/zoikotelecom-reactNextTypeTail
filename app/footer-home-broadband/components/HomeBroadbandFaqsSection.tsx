"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "home-broadband-faqs",
  step: "05",
  eyebrow: "QUESTIONS",
  headingPrefix: "Home Broadband ",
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
      "Availability depends on your exact property, local infrastructure, and line or fibre reach. Online address checking isn’t ready on this page yet, so check directly with us before ordering.",
  },
  {
    id: "what-speed-do-i-need",
    question: "What speed do I need?",
    answer:
      "That depends on how many people are online, what you do at the same time—such as HD/4K streaming, video calls, large uploads/downloads, or gaming—and any speed estimates for your address rather than headline figures alone.",
  },
  {
    id: "will-my-price-change",
    question: "Will my price change?",
    answer:
      "Every cost—including monthly stages, one-off fees, and any price change dates—will be shown clearly before you agree, rather than left to assumptions.",
  },
  {
    id: "do-i-need-a-landline",
    question: "Do I need a landline?",
    answer:
      "Whether a phone line is required depends on the connection type and setup at your property—for example, full fibre versus part fibre or line/power requirements during installation.",
  },
  {
    id: "can-i-switch-or-move-home",
    question: "Can I switch or move home?",
    answer:
      "Yes, subject to your current contract terms, any applicable exit fees, and availability at your new property. Existing customers can also check upgrade options through their account.",
  },
  {
    id: "how-long-does-installation-take",
    question: "How long does installation take?",
    answer:
      "Timings vary depending on whether your setup involves self-install, an engineer visit, or an assessment, along with any landlord permissions or property access needs.",
  },
] as const;

export default function HomeBroadbandFaqsSection() {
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
