import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const STEPS = [
  { title: "Goal & setting", text: "What you want to achieve, and where.", tags: ["Track", "Monitor", "Measure"], tint: "bg-[#E6007E]" },
  { title: "Size & geography", text: "Rough device numbers and locations.", tags: ["Under 100", "100–1,000", "1,000+", "Not sure"], tint: "bg-[#7C3AED]" },
  { title: "Data needs", text: "How often devices report, and how long data is kept.", tags: ["Frequency", "Retention"], tint: "bg-[#3D6BF0]" },
  { title: "Privacy & security", text: "Who controls the data, worker privacy and device updates.", tags: ["Roles", "Location privacy", "Updates"], tint: "bg-[#A21CAF]" },
] as const;

export default function RequirementsBuilderSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div>
          <SectionHeading
            number="03"
            eyebrow="Requirements builder"
            title={
              <>
                Four steps <Accent>to describe it</Accent>
              </>
            }
            description="A discovery tool is coming soon. Completing it won’t create an order or commitment."
          />

          <ol className="mt-8 space-y-4">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="flex gap-4 rounded-[14px] border border-[#ECEEF6] bg-white px-5 py-4 shadow-[0_8px_24px_-16px_rgba(20,27,92,0.22)]"
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-[13px] font-bold text-white ${s.tint}`}>
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[14px] font-bold text-[#141B5C]">{s.title}</h3>
                  <p className="mt-0.5 text-[12.5px] text-[#64748B]">{s.text}</p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-[5px] bg-[#F1F2F8] px-2 py-1 text-[10px] font-medium text-[#4B5480]">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative aspect-[600/560] w-full overflow-hidden rounded-[20px] shadow-[0_24px_50px_-24px_rgba(20,27,92,0.45)]">
          <Image
            src="/Images/iot-use-cases/requirements-team.webp"
            alt="Team planning a project with sticky notes on a wall"
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
          <span className="absolute left-4 top-4 rounded-[5px] bg-[#FFF2C6] px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#8A6200]">
            Coming soon
          </span>
          <div className="absolute inset-x-4 bottom-4 rounded-[14px] bg-white/95 px-5 py-4 shadow-[0_12px_30px_-10px_rgba(20,27,92,0.35)] backdrop-blur sm:inset-x-6 sm:bottom-6">
            <p className="text-[14px] font-bold text-[#141B5C]">Prefer to talk it through?</p>
            <p className="mt-1 text-[12px] leading-[1.5] text-[#4A5568]">
              Tell us your purpose, rough device numbers and how to reach you.
              Please leave out patient records, worker routes, credentials or
              sensitive site details.
            </p>
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center gap-0.5 text-[12px] font-bold text-[#E6007E] hover:underline"
            >
              Discuss your use case
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
