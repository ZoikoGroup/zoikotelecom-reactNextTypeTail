import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

type Step = {
  step: string;
  title: string;
  border: string;
  label: string;
  groups: { name: string; options: string[] }[];
};

const STEPS: Step[] = [
  {
    step: "Step 01",
    title: "Your assets",
    border: "border-[#22B573]",
    label: "text-[#16A36A]",
    groups: [
      { name: "Asset category", options: ["Vehicles", "Powered", "Battery", "Sensors"] },
      { name: "Purpose", options: ["Operations", "Maintenance", "Audit"] },
      { name: "Scale", options: ["Approximate count"] },
    ],
  },
  {
    step: "Step 02",
    title: "Where they go",
    border: "border-[#3D6BF0]",
    label: "text-[#3D6BF0]",
    groups: [
      { name: "Footprint", options: ["Local", "Regional", "National", "International"] },
      { name: "Movement", options: ["Roads", "Depots", "Remote"] },
      { name: "Usage", options: ["Shifts", "Private use?"] },
    ],
  },
  {
    step: "Step 03",
    title: "Devices",
    border: "border-[#8B5CF6]",
    label: "text-[#8B5CF6]",
    groups: [
      { name: "Device", options: ["Existing", "New", "Unknown"] },
      { name: "Signals", options: ["GNSS", "Cell", "BLE", "RFID"] },
      { name: "Install", options: ["OBD", "Hardwired", "Battery"] },
    ],
  },
  {
    step: "Step 04",
    title: "Privacy",
    border: "border-[#E6007E]",
    label: "text-[#E6007E]",
    groups: [
      { name: "People affected", options: ["Drivers", "Passengers"] },
      { name: "Off-duty use", options: ["Yes", "No", "Unsure"] },
      { name: "Notices", options: ["Prepared", "Not yet"] },
    ],
  },
];

export default function ScopeStepsSection() {
  return (
    <section id="plan" className="w-full scroll-mt-24 bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="03"
          eyebrow="Plan your needs"
          title={
            <>
              Four steps <Accent>to scope it</Accent>
            </>
          }
          description="An optional planner is coming soon. No plate numbers, names, addresses or live routes are needed."
        />

        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li
              key={s.step}
              className={`rounded-[14px] border-[1.5px] bg-white px-5 pb-6 pt-5 shadow-[0_10px_28px_-16px_rgba(20,27,92,0.2)] ${s.border}`}
            >
              <p className={`text-[10.5px] font-bold uppercase tracking-[0.1em] ${s.label}`}>
                {s.step}
              </p>
              <h3 className="mt-2 text-[15px] font-bold text-[#141B5C]">{s.title}</h3>
              <dl className="mt-3 space-y-3">
                {s.groups.map((g) => (
                  <div key={g.name}>
                    <dt className="text-[11.5px] font-bold text-[#141B5C]">{g.name}</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {g.options.map((o) => (
                        <span
                          key={o}
                          className="rounded-[5px] bg-[#F1F2F8] px-2 py-1 text-[10.5px] font-medium text-[#4B5480]"
                        >
                          {o}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>

        <p className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-[13px] text-[#3B4466]">
          <span className="rounded-[5px] bg-[#FFF2C6] px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#8A6200]">
            Coming soon
          </span>
          Until then,
          <Link
            href="/contact"
            className="inline-flex items-center gap-0.5 font-semibold text-[#E6007E] hover:underline"
          >
            discuss a fleet requirement
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
