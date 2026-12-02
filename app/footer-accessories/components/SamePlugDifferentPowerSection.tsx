import { Check } from "lucide-react";

const sectionContent = {
  id: "chargers-and-cables",
  step: "03",
  eyebrow: "CHARGERS & CABLES",
  headingLine1: "Same plug, ",
  headingLine1Accent: "different",
  headingLine2Accent: "power",
  description: "A USB-C connector tells you its shape — not what it can do.",
  plugBadge: "USB-C",
  specPills: [
    {
      id: "power-profile",
      label: "Power profile?",
      className: "bg-gradient-to-r from-[#e1187d] to-[#ec4899] text-white",
    },
    {
      id: "watts",
      label: "Watts?",
      className: "bg-gradient-to-r from-[#7c3aed] to-[#9333ea] text-white",
    },
    {
      id: "cable-current",
      label: "Cable current?",
      className: "bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white",
    },
    {
      id: "data-speed",
      label: "Data speed?",
      className: "bg-gradient-to-r from-[#f472b6] to-[#fb7185] text-[#2b091d]",
    },
  ],
  leftBox: {
    title: "Shape",
    subtitle: "Fits the port",
  },
  rightBox: {
    title: "Capability",
    subtitle: "Shown on the specs, not the plug",
  },
} as const;

interface PowerChecklistItem {
  id:
    | "usb-pd-profiles"
    | "rated-watts-per-port"
    | "cable-rated-for-power"
    | "no-universal-fast-charging";
  text: string;
}

const powerChecklist: readonly PowerChecklistItem[] = [
  {
    id: "usb-pd-profiles",
    text: "Match the USB Power Delivery profiles your device accepts",
  },
  {
    id: "rated-watts-per-port",
    text: "Check the charger’s rated watts per port",
  },
  {
    id: "cable-rated-for-power",
    text: "Higher-power charging may need a cable rated for it",
  },
  {
    id: "no-universal-fast-charging",
    text: "No charger is “universal fast charging” for every device",
  },
] as const;

export default function SamePlugDifferentPowerSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left column: step, heading & power checklist */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {sectionContent.step}
              </span>
              <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.12]">
              {sectionContent.headingLine1}
              <span className="text-[#b81d78]">
                {sectionContent.headingLine1Accent}
              </span>
              <br />
              <span className="text-[#b81d78]">
                {sectionContent.headingLine2Accent}
              </span>
            </h2>

            <p className="mt-2.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {sectionContent.description}
            </p>

            <ul className="mt-4 space-y-2.5">
              {powerChecklist.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                    aria-hidden="true"
                  />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: USB-C capability diagram card */}
          <div className="lg:col-span-7">
            <div className="flex min-h-[295px] flex-col justify-between rounded-[24px] bg-[radial-gradient(ellipse_75%_65%_at_88%_20%,rgba(168,85,247,0.45)_0%,transparent_72%),linear-gradient(135deg,#070624_0%,#141046_52%,#4c38a8_100%)] p-6 text-white shadow-[0_14px_32px_rgba(15,23,42,0.12)] sm:p-7">
              {/* Top diagram: USB-C plug + branch lines + capability pills */}
              <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                {/* Left connector block */}
                <div className="flex items-center sm:col-span-5">
                  <div
                    className="h-[2.5px] w-4 bg-white/80"
                    aria-hidden="true"
                  />
                  <div className="flex h-12 w-28 items-center justify-center rounded-xl border border-white/25 bg-[#19162d] px-3 shadow-md">
                    <span className="rounded-md bg-[#2a2547] px-2.5 py-1 text-[10.5px] font-extrabold tracking-wide text-white">
                      {sectionContent.plugBadge}
                    </span>
                  </div>
                  <div
                    className="h-[2.5px] w-4 bg-white/80"
                    aria-hidden="true"
                  />
                  <div
                    aria-hidden="true"
                    className="h-7 w-5 rounded-r-md border border-l-0 border-white/40 bg-white/15"
                  />
                </div>

                {/* Connector lines on desktop */}
                <div
                  aria-hidden="true"
                  className="hidden h-36 sm:col-span-2 sm:flex sm:items-center sm:justify-center"
                >
                  <svg
                    viewBox="0 0 80 140"
                    className="h-full w-full overflow-visible"
                    fill="none"
                  >
                    <path
                      d="M0 70 C36 70, 36 20, 80 20"
                      stroke="#ec4899"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M0 70 C40 70, 40 53, 80 53"
                      stroke="#a855f7"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M0 70 C40 70, 40 87, 80 87"
                      stroke="#3b82f6"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M0 70 C36 70, 36 120, 80 120"
                      stroke="#f472b6"
                      strokeWidth="2.2"
                    />
                  </svg>
                </div>

                {/* Right capability pills */}
                <div className="flex flex-col gap-2 sm:col-span-5">
                  {sectionContent.specPills.map((pill) => (
                    <div
                      key={pill.id}
                      className={`rounded-full px-4 py-1.5 text-center text-[10px] font-extrabold shadow-xs ${pill.className}`}
                    >
                      {pill.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom two-column comparison boxes */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/15 bg-white/[0.11] px-4 py-3 backdrop-blur-md">
                  <p className="text-[11px] font-extrabold text-white">
                    {sectionContent.leftBox.title}
                  </p>
                  <p className="mt-0.5 text-[9.5px] text-white/75">
                    {sectionContent.leftBox.subtitle}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/[0.11] px-4 py-3 backdrop-blur-md">
                  <p className="text-[11px] font-extrabold text-white">
                    {sectionContent.rightBox.title}
                  </p>
                  <p className="mt-0.5 text-[9.5px] text-white/75">
                    {sectionContent.rightBox.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
