"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "sip-voip-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "SIP & VoIP ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "what-is-sip-trunking",
    question: "What is SIP trunking?",
    answer:
      "SIP trunking connects a compatible phone system (PBX) you already have to IP-based calling over a suitable data connection, rather than relying on traditional legacy lines.",
  },
  {
    id: "how-is-hosted-voip-different",
    question: "How is hosted VoIP different?",
    answer:
      "Hosted VoIP moves the calling platform to a provider environment so you do not manage an on-site PBX yourself, with setup shaped around your users, devices and service scope.",
  },
  {
    id: "can-i-keep-my-existing-numbers",
    question: "Can I keep my existing numbers?",
    answer:
      "Number porting depends on eligibility, account authority and carrier checks. We review your numbers and current provider first, and ask that you do not cancel your existing service early.",
  },
  {
    id: "will-my-pbx-work",
    question: "Will my PBX work?",
    answer:
      "PBX compatibility depends on the model, software version, connectivity and tested compatibility with our team during a pre-migration review.",
  },
  {
    id: "what-if-broadband-or-power-fails",
    question: "What if broadband or power fails?",
    answer:
      "IP calling depends on both power and an internet connection. If either fails, calls can stop — including calls to emergency services — so we review backup power, alternative calling options, emergency location per site and alarms or telecare before any migration.",
  },
  {
    id: "how-much-does-it-cost",
    question: "How much does it cost?",
    answer:
      "Costs depend on your chosen calling model, capacity, numbers and scope. We provide a written quote covering charges, term, usage and tax — with a version and expiry — after scoping your requirements.",
  },
] as const;

export default function SipAndVoipFaqsSection() {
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
