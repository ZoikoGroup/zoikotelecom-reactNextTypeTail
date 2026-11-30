import { Cpu, Smartphone } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

export default function SimDifferenceSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          number="01"
          eyebrow="Know the difference"
          title={
            <>
              IoT SIMs aren’t <Accent>phone SIMs</Accent>
            </>
          }
          description="A device that runs on its own has different needs from a person’s phone."
        />

        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#ECEEF6] shadow-[0_14px_36px_-20px_rgba(20,27,92,0.25)] md:grid-cols-2">
          <div className="flex items-start gap-6 bg-white px-6 py-8 sm:px-10">
            <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <span aria-hidden="true" className="absolute bottom-0 h-2 w-14 rounded-full bg-[#141B5C]/10 blur-[2px]" />
              <span className="absolute left-0 top-3 h-9 w-6 rounded-[5px] bg-[#FBBF24]" aria-hidden="true" />
              <span className="relative flex h-14 w-9 items-center justify-center rounded-[8px] bg-gradient-to-b from-[#A21CAF] to-[#E6007E] text-white">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </span>
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#E6007E]">
                Consumer mobile
              </p>
              <h3 className="mt-1.5 text-[17px] font-bold text-[#141B5C]">A person’s phone</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#4A5568]">
                A SIM plan for calls, texts and data on a handset someone
                carries and charges.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-6 border-t border-[#ECEEF6] bg-[#F1FAF6] px-6 py-8 sm:px-10 md:border-l md:border-t-0">
            <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-[10px] border-2 border-dashed border-[#1E3A8A]/40 text-[#1E3A8A]">
                <Cpu className="h-7 w-7" aria-hidden="true" />
              </span>
              <span aria-hidden="true" className="absolute right-0 top-1 h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#16A36A]">
                Business IoT
              </p>
              <h3 className="mt-1.5 text-[17px] font-bold text-[#141B5C]">An unattended device</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#4A5568]">
                Connectivity for devices that run on their own — often on
                batteries, in hard-to-reach places, sending small amounts of
                data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
