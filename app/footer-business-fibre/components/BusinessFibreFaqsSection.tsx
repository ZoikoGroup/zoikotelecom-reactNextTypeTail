"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "business-fibre-faqs",
  step: "09",
  eyebrow: "QUESTIONS",
  headingPrefix: "Business Fibre ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "what-is-business-fibre",
    question: "What is business fibre?",
    answer:
      "Business fibre covers workplace connectivity options ranging from shared business fibre broadband (FTTP or part fibre, depending on the site) to dedicated leased line access, scoped around your premises and operational requirements.",
  },
  {
    id: "is-it-the-same-as-a-leased-line",
    question: "Is it the same as a leased line?",
    answer:
      "No. Full fibre is an underlying access technology, whereas a leased line is a dedicated service model with uncontended capacity reserved for your site and typically symmetrical upload and download speeds confirmed per quote.",
  },
  {
    id: "can-i-check-multiple-sites",
    question: "Can I check multiple sites?",
    answer:
      "Yes. Each site—whether an office, shop, or warehouse—is captured and reviewed individually so availability, survey needs, and service options reflect that exact premises rather than pooled assumptions.",
  },
  {
    id: "can-i-get-a-static-ip-or-backup",
    question: "Can I get a static IP or backup?",
    answer:
      "Static IP addresses and backup or failover connectivity are not included by default. Tell our business team what you need during consultation—any static IPs and independently verified failover options will be itemised in your quote.",
  },
  {
    id: "what-will-i-pay",
    question: "What will I pay?",
    answer:
      "No prices are published or promised online here. Once our team scopes your requirements, you receive an itemised, versioned quote showing recurring and one-off charges, tax basis (inc. or ex. VAT), contract term, and any scheduled price changes before you accept.",
  },
  {
    id: "will-switching-interrupt-service",
    question: "Will switching interrupt service?",
    answer:
      "Potential downtime depends on your existing setup, whether a site survey or landlord wayleave is required, and how voice or number migrations are scheduled. Your switch plan and installation date are confirmed only after quote acceptance.",
  },
] as const;

export default function BusinessFibreFaqsSection() {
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
