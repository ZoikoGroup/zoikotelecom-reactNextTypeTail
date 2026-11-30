import {
  ArrowUp,
  Link2,
  MessageSquare,
  PhoneCall,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "number-capabilities",
  step: "02",
  eyebrow: "CAPABILITIES",
  headingPrefix: "What a number ",
  headingAccent: "can do",
  description:
    "Each capability is confirmed for your specific number and service — nothing is assumed.",
} as const;

type CapabilityStatusTone = "neutral" | "warning";

interface CapabilityRowItem {
  id:
    | "inbound-calls"
    | "outbound-calls"
    | "call-forwarding"
    | "sms"
    | "emergency-calls";
  capability: string;
  meaning: string;
  status: string;
  statusTone: CapabilityStatusTone;
  icon: LucideIcon;
}

const capabilityRows: readonly CapabilityRowItem[] = [
  {
    id: "inbound-calls",
    capability: "Inbound calls",
    meaning: "Receive calls on your number",
    status: "TO BE CONFIRMED",
    statusTone: "neutral",
    icon: PhoneCall,
  },
  {
    id: "outbound-calls",
    capability: "Outbound calls",
    meaning: "Make calls showing your number",
    status: "TO BE CONFIRMED",
    statusTone: "neutral",
    icon: ArrowUp,
  },
  {
    id: "call-forwarding",
    capability: "Call forwarding",
    meaning: "Route calls to another destination",
    status: "TO BE CONFIRMED",
    statusTone: "neutral",
    icon: Link2,
  },
  {
    id: "sms",
    capability: "SMS",
    meaning: "Receive text messages",
    status: "NOT ASSUMED",
    statusTone: "neutral",
    icon: MessageSquare,
  },
  {
    id: "emergency-calls",
    capability: "Emergency calls",
    meaning: "Calling 999 or 112",
    status: "DEPENDS ON SETUP — DON’T RELY ON INBOUND-ONLY NUMBERS",
    statusTone: "warning",
    icon: TriangleAlert,
  },
] as const;

const statusPillClasses: Record<CapabilityStatusTone, string> = {
  neutral: "bg-[#eef1f8] text-[#52607a]",
  warning: "bg-[#f8e7c4] text-[#9a5b13]",
};

export default function WhatANumberCanDoSection() {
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

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Capabilities table card */}
        <div className="mt-7 overflow-hidden rounded-3xl border border-[#eaecf4] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.045)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-[#120624] text-[9px] font-bold uppercase tracking-[0.14em] text-white/80">
                  <th scope="col" className="py-3.5 pr-4 pl-6">
                    CAPABILITY
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    WHAT IT MEANS
                  </th>
                  <th scope="col" className="py-3.5 pr-6 pl-4">
                    STATUS
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#eef0f7]">
                {capabilityRows.map((row) => {
                  const Icon = row.icon;

                  return (
                    <tr key={row.id} className="transition hover:bg-[#fafbfe]">
                      <td className="py-3.5 pr-4 pl-6 align-middle">
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#fcebf4] text-[#d81b76]">
                            <Icon
                              className="h-3.5 w-3.5 stroke-[2.2]"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="whitespace-nowrap text-[11.5px] font-extrabold text-[#0c1438]">
                            {row.capability}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 align-middle text-[11px] font-medium text-[#4b5563]">
                        {row.meaning}
                      </td>

                      <td className="py-3.5 pr-6 pl-4 align-middle">
                        <span
                          className={`inline-flex items-center rounded-md px-2.5 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.08em] ${statusPillClasses[row.statusTone]}`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
