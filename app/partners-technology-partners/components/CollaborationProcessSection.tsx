import Image from "next/image";

const timelineSteps = [
  {
    title: "Discovery",
    description: "A short enquiry.",
    bg: "#E0127C",
    icon: "/Images/partners-technology-partners/icons/step-discovery.svg",
  },
  {
    title: "Fit screening",
    description: "Does it match a track?",
    bg: "#7B3FE4",
    icon: "/Images/partners-technology-partners/icons/step-fit-screening.svg",
  },
  {
    title: "Owner review",
    description: "The right team looks closer.",
    bg: "#3D7BFF",
    icon: "/Images/partners-technology-partners/icons/step-owner-review.svg",
  },
  {
    title: "Due diligence",
    description: "Security, legal, procurement.",
    bg: "#A3237D",
    icon: "/Images/partners-technology-partners/icons/step-due-diligence.svg",
  },
  {
    title: "Possible agreement",
    description: "Only if both agree.",
    bg: "#FFB84D",
    icon: "/Images/partners-technology-partners/icons/step-possible-agreement.svg",
  },
  {
    title: "Collaboration",
    description: "Work starts as agreed.",
    bg: "#8FE0FF",
    icon: "/Images/partners-technology-partners/icons/step-collaboration.svg",
  },
] as const;

export default function CollaborationProcessSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#12081F] px-6 py-[50px] text-white sm:px-10 lg:px-[120px]">
      {/* Server racks subtle background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
      >
        <Image
          src="/Images/partners-technology-partners/collaboration-server-racks.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Radial glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 90% 0%, rgba(224, 18, 124, 0.35) 0%, rgba(224, 18, 124, 0) 45%), radial-gradient(circle at 0% 100%, rgba(123, 63, 228, 0.35) 0%, rgba(123, 63, 228, 0) 45%)",
        }}
      />

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center gap-[21px]">
        {/* Header */}
        <div className="flex max-w-[760px] flex-col items-center gap-[9px] text-center">
          <p className="flex items-center justify-center gap-3">
            <span
              className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              02
            </span>
            <span
              className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-white/82"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              How collaboration works
            </span>
          </p>

          <h2
            className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-white sm:text-[42px] sm:leading-[47px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            From first chat{" "}
            <span className="text-[#FF8FC4]">
              to possible
              <br className="hidden sm:inline" /> agreement
            </span>
          </h2>

          <p className="text-[16px] leading-[27.2px] text-white/82 sm:text-[17px]">
            No step is automatic — and no commitment is made until both sides
            sign.
          </p>
        </div>

        {/* 6-step Horizontal Timeline */}
        <div className="relative mt-2 w-full">
          {/* Connecting gradient bar behind icons on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[84px] right-[84px] top-[32px] hidden h-[3px] lg:block"
            style={{
              background:
                "linear-gradient(90deg, #E0127C 0%, #7B3FE4 50%, #3D7BFF 100%)",
            }}
          />

          <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-3">
            {timelineSteps.map((step) => (
              <li
                key={step.title}
                className="flex flex-col items-center gap-1 text-center"
              >
                <div
                  className="relative z-10 flex h-16 w-16 items-center justify-center rounded-[20px]"
                  style={{
                    backgroundColor: step.bg,
                    boxShadow: "0 0 0 8px rgba(255, 255, 255, 0.06)",
                  }}
                >
                  <Image
                    src={step.icon}
                    alt=""
                    width={26}
                    height={26}
                    className="h-[26px] w-[26px]"
                  />
                </div>

                <h3
                  className="pt-2.5 text-[15px] font-extrabold leading-[1.25] text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {step.title}
                </h3>

                <p className="text-[12.5px] leading-[20px] text-white/78">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
