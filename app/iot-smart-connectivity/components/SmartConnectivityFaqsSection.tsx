"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "smart-connectivity-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "Smart Connectivity ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "what-is-smart-connectivity",
    question: "What is smart connectivity?",
    answer:
      "Smart connectivity brings devices, edge gateways, access technologies, and data integration together to support monitoring and operational visibility—scoped around your site setting, power constraints, and governance requirements.",
  },
  {
    id: "is-one-connectivity-technology-right-for-every-site",
    question: "Is one connectivity technology right for every site?",
    answer:
      "No. Options such as 4G/5G, LTE-M, NB-IoT, Wi-Fi, wired Ethernet/serial, and short-range local radio each suit different conditions depending on coverage, site environment, battery life, support model, and integration needs.",
  },
  {
    id: "can-existing-sensors-and-gateways-be-reused",
    question: "Can existing sensors and gateways be reused?",
    answer:
      "Reuse depends on technical verification rather than model names alone—protocols, firmware versions, frequency bands, power profiles, interfaces, and security capabilities must all be checked before reuse.",
  },
  {
    id: "can-data-connect-to-our-existing-applications",
    question: "Can data connect to our existing applications?",
    answer:
      "Data and integration paths—whether events, alerts, or historical records—are reviewed during scoping to align with your cloud environment, on-site systems, or third-party vendor platforms.",
  },
  {
    id: "does-smart-connectivity-include-live-dashboards-and-alerts",
    question: "Does Smart Connectivity include live dashboards and alerts?",
    answer:
      "No. Live device dashboards, provisioning, and alerting are not currently available, and any future status views keep states such as Online, Stale, Offline, Maintenance, and Unknown clearly distinct.",
  },
  {
    id: "how-can-our-business-assess-a-deployment",
    question: "How can our business assess a deployment?",
    answer:
      "Start with a structured consultation covering your device estate, interfaces, gateway pattern, broad geography, outage fallback needs, and security or privacy boundaries before moving toward site testing and design.",
  },
] as const;

export default function SmartConnectivityFaqsSection() {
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
