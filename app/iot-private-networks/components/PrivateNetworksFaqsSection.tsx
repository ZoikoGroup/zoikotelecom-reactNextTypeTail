"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const sectionContent = {
  id: "private-networks-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "Private Networks ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "what-is-a-private-mobile-network",
    question: "What is a private mobile network?",
    answer:
      "A private mobile network is a dedicated cellular setup—using private or shared spectrum, SIM or eSIM identities, radio access, and a cellular core—scoped to your site rather than shared as a general public consumer network.",
  },
  {
    id: "do-we-automatically-receive-spectrum-licence",
    question: "Do we automatically receive a private 5G spectrum licence?",
    answer:
      "No. Spectrum licences are not automatic—Ofcom routes such as Shared Access or Local Access each carry their own conditions, and frequency availability, fees, power limits, and grant depend on the regulatory process and your site.",
  },
  {
    id: "is-private-5g-same-as-wifi-vpn-slicing",
    question: "Is private 5G the same as Wi-Fi, VPN or network slicing?",
    answer:
      "No. Private LTE/5G is a site-scoped cellular network, whereas Wi-Fi or wired options use different local access technologies, and VPNs or network slices provide logical separation over existing or provider networks.",
  },
  {
    id: "can-existing-devices-and-sims-be-reused",
    question: "Can existing devices and SIMs be reused?",
    answer:
      "There is no universal compatibility. Existing devices and SIMs or eSIMs may be reusable only after checking band support, firmware, certification, and testing for your specific site and architecture.",
  },
  {
    id: "can-this-support-critical-operations-worker-location",
    question:
      "Can this support critical operations or worker-location services?",
    answer:
      "Service targets only follow a measured design, contract, and testing—and this setup is not approved for life safety. Any worker-location or operational data use requires clear purpose, minimisation, transparency, and DPIA consideration.",
  },
  {
    id: "how-do-we-discuss-a-private-network-project",
    question: "How do we discuss a private network project?",
    answer:
      "Start with a consultation around your site environment, objectives, radio survey evidence status, and governance requirements so options can be scoped and reviewed together rather than treated as off-the-shelf inventory.",
  },
] as const;

export default function PrivateNetworksFaqsSection() {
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
