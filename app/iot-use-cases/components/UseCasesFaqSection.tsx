"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const FAQS = [
  {
    id: "what-is",
    question: "What is an IoT use case?",
    answer:
      "It’s a specific job connected devices do for a business — such as tracking trailers, reading meters or watching room temperatures — along with the connectivity it needs.",
  },
  {
    id: "industries",
    question: "Which industries can use IoT?",
    answer:
      "Almost any. Logistics, utilities, facilities, manufacturing, agriculture and care settings are common examples, but the device and connectivity needs differ in each.",
  },
  {
    id: "existing-device",
    question: "Can my existing device or IoT SIM work?",
    answer:
      "Possibly. Every device starts as “needs review” — we check its radio type, bands and SIM form, and whether it relies on 2G or 3G networks.",
  },
  {
    id: "guarantee",
    question: "Can Zoiko guarantee coverage or live tracking?",
    answer:
      "No. Coverage is checked per site with network partners, and tracking data always shows when it was last seen rather than claiming to be live.",
  },
  {
    id: "compliant",
    question: "Is a temperature, health or industrial sensor automatically compliant?",
    answer:
      "No. Compliance depends on how the device is used, the data it handles and your sector’s rules. Your own legal and compliance teams need to review it.",
  },
  {
    id: "discuss",
    question: "How can my organisation discuss an IoT project?",
    answer:
      "Use “Discuss your use case” to tell us your purpose, rough device numbers and locations. An enquiry isn’t an order, and “not sure” is a fine answer.",
  },
] as const;

export default function UseCasesFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faqs" className="w-full bg-[#F4F5FB] py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="06"
          eyebrow="Questions"
          title={
            <>
              IoT Use Cases <Accent>FAQs</Accent>
            </>
          }
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-x-6">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-[10px] border border-[#E6E8F2] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-[13.5px] font-bold text-[#141B5C]">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <Minus className="h-4 w-4 shrink-0 text-[#E6007E]" strokeWidth={2.4} aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4 shrink-0 text-[#E6007E]" strokeWidth={2.4} aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <p
                    id={panelId}
                    className="border-t border-[#F1F2F8] px-5 pb-4 pt-3 text-[13px] leading-[1.6] text-[#4A5568]"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
