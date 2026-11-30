"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const FAQS = [
  {
    id: "what-is-iot",
    question: "What is IoT connectivity?",
    answer:
      "It’s the mobile network connection that lets business devices — trackers, sensors, meters and equipment — send data without someone carrying or charging them.",
  },
  {
    id: "phone-sim",
    question: "Can I use a normal phone SIM in a device?",
    answer:
      "Sometimes, but it’s rarely the right fit. Phone plans are built for calls and handsets, while IoT devices often need small data volumes, long life and different network access.",
  },
  {
    id: "every-country",
    question: "Do you cover every country?",
    answer:
      "We don’t make coverage claims from a map. Tell us the countries and sites, and we’ll check availability with our network partners.",
  },
  {
    id: "device-work",
    question: "Will my device work?",
    answer:
      "Every device starts as “needs review”. Radio type, bands and SIM form all affect suitability, and older 2G or 3G devices may need replacing.",
  },
  {
    id: "price-list",
    question: "Is there a price list?",
    answer:
      "Not yet. Pricing depends on device numbers, data use, countries and support needs, so we provide a written quote after assessing your requirements.",
  },
  {
    id: "track-staff",
    question: "Can I track my staff?",
    answer:
      "Monitoring staff isn’t a general feature. Tracking vehicles or equipment can reveal where people are, so it needs its own privacy and legal review.",
  },
] as const;

export default function IotSolutionsFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faqs" className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="06"
          eyebrow="Questions"
          title={
            <>
              IoT Solutions <Accent>FAQs</Accent>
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
                className="overflow-hidden rounded-[10px] border border-[#E6E8F2] bg-white shadow-[0_6px_18px_-12px_rgba(20,27,92,0.2)]"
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
