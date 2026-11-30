import { Check } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const ROWS = [
  { asset: "Van (example)", seen: "timestamp", accuracy: "± metres", state: "Reporting", tone: "bg-[#DDF7EA] text-[#118555]" },
  { asset: "Trailer (example)", seen: "timestamp", accuracy: "± metres", state: "Stale", tone: "bg-[#FFF0D6] text-[#B26A00]" },
  { asset: "Generator (example)", seen: "—", accuracy: "—", state: "No signal", tone: "bg-[#EEF0F6] text-[#5B647E]" },
] as const;

const POINTS = [
  "Last-seen time, not “live”",
  "Accuracy range shown with each position",
  "Stale, pending and no-signal states",
  "An accessible list, not just a map",
] as const;

export default function HonestDataSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Specimen asset list */}
        <figure className="order-2 overflow-hidden rounded-[16px] border border-[#ECEEF6] bg-white shadow-[0_18px_40px_-18px_rgba(20,27,92,0.3)] lg:order-1">
          <figcaption className="flex items-center justify-between bg-[#141B5C] px-5 py-3.5">
            <span className="text-[13px] font-bold text-white">Asset list</span>
            <span className="rounded-full bg-[#8B5CF6]/30 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-[#DCCBFF]">
              Specimen
            </span>
          </figcaption>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[440px] text-left">
              <thead>
                <tr className="border-b border-[#ECEEF6] text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#7A82A0]">
                  <th scope="col" className="px-5 py-3">Asset</th>
                  <th scope="col" className="px-3 py-3">Last seen</th>
                  <th scope="col" className="px-3 py-3">Accuracy</th>
                  <th scope="col" className="px-5 py-3">State</th>
                </tr>
              </thead>
              <tbody className="text-[12px] text-[#141B5C]">
                {ROWS.map((r) => (
                  <tr key={r.asset} className="border-b border-[#F2F3F8] last:border-0">
                    <th scope="row" className="px-5 py-4 font-semibold">{r.asset}</th>
                    <td className="px-3 py-4 text-[#4B5480]">{r.seen}</td>
                    <td className="px-3 py-4 text-[#4B5480]">{r.accuracy}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-[5px] px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] ${r.tone}`}>
                        {r.state}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="h-12" aria-hidden="true" />
        </figure>

        <div className="order-1 lg:order-2">
          <SectionHeading
            number="04"
            eyebrow="Honest data"
            title={
              <>
                “Live” is never <Accent>assumed</Accent>
              </>
            }
            description="When tracking views exist, every position will show when it was last seen and how accurate it is — with clear stale and offline states."
          />
          <ul className="mt-6 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[13.5px] text-[#3B4466]">
                <Check className="h-4 w-4 shrink-0 text-[#E6007E]" strokeWidth={2.5} aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
