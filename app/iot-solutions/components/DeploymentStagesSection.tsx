import SectionHeading, { Accent } from "./SectionHeading";

const STATUS = {
  open: { label: "Open now", className: "bg-[#DDF7EA] text-[#118555]" },
  soon: { label: "Coming soon", className: "bg-[#FFF0D6] text-[#B26A00]" },
  notLive: { label: "Not live", className: "bg-[#EEF0F6] text-[#5B647E]" },
} as const;

const STAGES: readonly {
  stage: string;
  title: string;
  text: string;
  status: keyof typeof STATUS;
  bar: string;
}[] = [
  { stage: "Stage 01", title: "Explore", text: "Read about use cases and what to consider.", status: "open", bar: "bg-[#2DD4BF]" },
  { stage: "Stage 02", title: "Assess", text: "An optional, non-binding requirements check.", status: "soon", bar: "bg-[#38BDF8]" },
  { stage: "Stage 03", title: "Enquire", text: "Talk to our business team about your devices.", status: "open", bar: "bg-[#818CF8]" },
  { stage: "Stage 04", title: "Quote & order", text: "A written quote and contract — then SIMs and activation.", status: "notLive", bar: "bg-[#F472B6]" },
];

/* Dividers between stages: stacked on mobile, 2x2 on tablet, one row on desktop. */
const DIVIDERS = [
  "",
  "border-t sm:border-l sm:border-t-0",
  "border-t lg:border-l lg:border-t-0",
  "border-t sm:border-l lg:border-t-0",
] as const;

export default function DeploymentStagesSection() {
  return (
    <section className="w-full bg-[#F4F5FB] py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          number="04"
          eyebrow="How it works"
          title={
            <>
              From idea <Accent>to deployment</Accent>
            </>
          }
          description="Each stage is separate. Nothing is ordered from an enquiry."
        />

        <ol className="mt-10 grid grid-cols-1 overflow-hidden rounded-[16px] bg-[#141B5C] shadow-[0_18px_40px_-18px_rgba(20,27,92,0.55)] sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s, i) => {
            const status = STATUS[s.status];
            return (
              <li
                key={s.stage}
                className={`relative border-white/10 px-6 pb-7 pt-8 ${DIVIDERS[i]}`}
              >
                <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[3px] ${s.bar}`} />
                <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#5EEAD4]">
                  {s.stage}
                </p>
                <h3 className="mt-2 text-[16px] font-bold text-white">{s.title}</h3>
                <p className="mt-1.5 min-h-[38px] text-[12px] leading-[1.55] text-white/65">{s.text}</p>
                <span
                  className={`mt-4 inline-block rounded-[5px] px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] ${status.className}`}
                >
                  {status.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
