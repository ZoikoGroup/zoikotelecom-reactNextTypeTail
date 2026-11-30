import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

const sectionContent = {
  id: "numbers-and-switching",
  step: "03",
  eyebrow: "NUMBERS & SWITCHING",
  headingPrefix: "Keeping your ",
  headingAccent: "numbers",
  description:
    "Porting depends on eligibility, authority and carrier checks. Please don’t cancel your current service early.",
  statusHeading: "Status is always shown honestly:",
  cta: {
    label: "Explore virtual numbers",
    href: "/virtual-numbers",
  },
  image: "/Images/sip/4.png",
  imageAlt:
    "Person holding a smartphone beside an open laptop on a wooden desk while checking number porting details",
} as const;

const portingChecks: readonly string[] = [
  "Ownership and authorised representative confirmed securely",
  "Each number checked against your current provider",
  "Nothing submitted without your explicit approval",
  "No phone numbers or letters of authority in a public form",
] as const;

const statusSteps: readonly string[] = [
  "Submitted",
  "Accepted",
  "Completed",
] as const;

export default function KeepingYourNumbersSection() {
  return (
    <section id={sectionContent.id} className="w-full bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left full-bleed photograph */}
        <div className="relative min-h-[280px] w-full overflow-hidden bg-[#1e293b] sm:min-h-[380px] lg:col-span-6 lg:min-h-[470px]">
          <Image
            src={sectionContent.image}
            alt={sectionContent.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right porting guidance column */}
        <div className="flex flex-col justify-center bg-white px-6 py-12 sm:px-10 lg:col-span-6 lg:px-12 lg:py-14">
          <div className="max-w-[520px]">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {sectionContent.step}
              </span>
              <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {sectionContent.headingPrefix}
              <span className="text-[#b81d78]">
                {sectionContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2.5 text-[12.5px] leading-[1.58] text-[#4b5563]">
              {sectionContent.description}
            </p>

            {/* Porting safeguards list */}
            <ul className="mt-5 space-y-2.5">
              {portingChecks.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#c81878]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Transparent status progression */}
            <div className="mt-5">
              <p className="text-[11px] font-extrabold text-[#0c1438]">
                {sectionContent.statusHeading}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {statusSteps.map((stepLabel, index) => (
                  <div key={stepLabel} className="flex items-center gap-2">
                    <span className="inline-flex h-7 items-center justify-center rounded-md bg-[#f5f6fb] px-3 text-[10.5px] font-bold text-[#1e1b4b]">
                      {stepLabel}
                    </span>

                    {index < statusSteps.length - 1 && (
                      <ChevronRight
                        className="h-3 w-3 shrink-0 stroke-[2.2] text-[#cbd5e1]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary navigation link */}
            <div className="mt-5">
              <Link
                href={sectionContent.cta.href}
                className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#c81878] transition hover:underline"
              >
                <span>{sectionContent.cta.label}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 stroke-[2.5]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
