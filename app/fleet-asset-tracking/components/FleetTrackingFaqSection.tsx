"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const FAQS = [
  {
    id: "track-live",
    question: "Can I track my vehicles live?",
    answer:
      "Tracking views are not live yet. When they launch, every position will show when it was last seen and how accurate it is, rather than claiming to be real-time.",
  },
  {
    id: "sim-enough",
    question: "Is a SIM enough to track something?",
    answer:
      "No. A SIM only provides connectivity. Tracking also needs a tracker device, a positioning method such as GNSS, a platform to view the data and governance around who can see it.",
  },
  {
    id: "stolen-vehicles",
    question: "Can this help recover stolen vehicles?",
    answer:
      "Location data can support an investigation, but we can’t promise recovery. Stolen-vehicle response depends on the device, coverage, insurers and the police.",
  },
  {
    id: "tell-drivers",
    question: "Do I need to tell my drivers?",
    answer:
      "Yes. Tracking a vehicle can track the person driving it, so workers should be told what is collected, why and who can see it — and off-duty use needs to be considered.",
  },
  {
    id: "existing-trackers",
    question: "Will my existing trackers keep working?",
    answer:
      "It depends on the device. Some older trackers rely on 2G or 3G networks that are being switched off, so we’ll review your devices before anything changes.",
  },
  {
    id: "cost",
    question: "How much does it cost?",
    answer:
      "Pricing depends on your assets, devices, connectivity and installation needs. Discuss your fleet requirement with us and we’ll scope it before quoting.",
  },
] as const;

export default function FleetTrackingFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faqs" className="w-full bg-[#F4F5FB] py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="07"
          eyebrow="Questions"
          title={
            <>
              Fleet &amp; Asset Tracking <Accent>FAQs</Accent>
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
