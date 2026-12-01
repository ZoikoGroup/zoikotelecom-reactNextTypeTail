import { Info, Layers, Lock, MapPin } from "lucide-react";

const steps = [
  {
    id: "check-address",
    title: "Check your address",
    description:
      "Postcode, then your exact address — flats included. Not listed? We'll help.",
    badge: "CHECKER ON CHECK AVAILABILITY",
    badgeStyle: "bg-[#FDEFD1] text-[#A8752A]",
    Icon: MapPin,
    iconBg: "bg-[#E5197E]",
    connectorColor: "bg-[#E58AD6]",
  },
  {
    id: "compare-three",
    title: "Compare up to three",
    description:
      "Only verified offers for your address, side by side with the same details.",
    badge: "AFTER ADDRESS CHECK",
    badgeStyle: "bg-[#F1EFF8] text-[#6E6A85]",
    Icon: Layers,
    iconBg: "bg-[#7C3AED]",
    connectorColor: "bg-[#6366F1]",
  },
  {
    id: "review-order",
    title: "Review & order securely",
    description: "See every charge and the contract summary before you agree.",
    badge: "NOT LIVE YET",
    badgeStyle: "bg-[#F1EFF8] text-[#6E6A85]",
    Icon: Lock,
    iconBg: "bg-[#3B82F6]",
    connectorColor: "",
  },
] as const;

export default function HowItWorksSteps() {
  return (
    <section
      className="w-full bg-white px-4 py-10 sm:px-8 lg:px-12 lg:py-14"
      style={{ fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif" }}
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Top notice pill */}
        <div className="mx-auto flex max-w-[960px] items-center gap-3 rounded-full border border-[#F3E2B8] bg-[#FDF6E7] px-5 py-3 text-[#7A6236] shadow-[0_2px_10px_rgba(180,140,60,0.06)]">
          <Info
            className="h-4 w-4 shrink-0 text-[#8A703D]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <p className="text-[12px] font-medium leading-snug sm:text-[13px]">
            We can help you understand broadband options. Confirm availability
            and current terms before ordering.
          </p>
        </div>

        {/* Section heading */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2">
            <span className="bg-gradient-to-r from-[#FF6BC1] to-[#C084FC] bg-clip-text text-[15px] font-extrabold italic tracking-tight text-transparent">
              01
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C0267D]">
              HOW IT WORKS
            </span>
          </div>

          <h2 className="mt-2.5 text-[32px] font-extrabold leading-tight tracking-[-0.02em] text-[#11183A] sm:text-[40px] lg:text-[44px]">
            Three steps{" "}
            <span className="text-[#C8106B]">to the right plan</span>
          </h2>

          <p className="mt-2.5 text-[13.5px] text-[#5B5B70] sm:text-[14.5px]">
            No &ldquo;best deal&rdquo; badges or estimated savings — just
            verified offers for your address.
          </p>
        </div>

        {/* Three step cards with desktop connectors */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-0">
          {steps.map((step, index) => {
            const {
              id,
              title,
              description,
              badge,
              badgeStyle,
              Icon,
              iconBg,
              connectorColor,
            } = step;
            const isLast = index === steps.length - 1;

            return (
              <div key={id} className="relative flex items-center lg:px-4">
                <div className="flex h-full w-full flex-col items-center rounded-[22px] border border-[#EFEBF7] bg-white px-7 py-8 text-center shadow-[0_12px_34px_rgba(24,20,60,0.06)] transition hover:shadow-[0_16px_40px_rgba(24,20,60,0.09)]">
                  <div
                    className={`${iconBg} flex h-12 w-12 items-center justify-center rounded-[14px] text-white shadow-[0_8px_18px_rgba(20,20,58,0.16)]`}
                  >
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 text-[17px] font-bold text-[#14143A]">
                    {title}
                  </h3>

                  <p className="mt-2.5 max-w-[260px] text-[12.5px] leading-[1.6] text-[#5C5C72]">
                    {description}
                  </p>

                  <span
                    className={`mt-6 inline-flex items-center rounded-full px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] ${badgeStyle}`}
                  >
                    {badge}
                  </span>
                </div>

                {/* Horizontal connector line on desktop */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={`hidden h-[2px] w-8 shrink-0 lg:block lg:translate-x-2 ${connectorColor}`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
