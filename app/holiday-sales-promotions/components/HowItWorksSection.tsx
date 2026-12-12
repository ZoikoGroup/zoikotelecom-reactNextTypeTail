import Image from "next/image";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Tell us what you need",
    description: "Your sites, services and how many people use them.",
    image: "/Images/holiday-sales-promotions/step-01-meeting.webp",
    alt: "Business team discussing connectivity requirements",
    tint: "linear-gradient(126deg, #E0127C 0%, #0E0628 100%)",
  },
  {
    step: "02",
    title: "Get a written quote",
    description:
      "With the standard price, discount, contract length and any scheduled price rises.",
    image: "/Images/holiday-sales-promotions/step-02-quote.webp",
    alt: "Written contract quote and summary documents on a desk",
    tint: "linear-gradient(126deg, #7B3FE4 0%, #0E0628 100%)",
  },
  {
    step: "03",
    title: "Accept by 14 February",
    description: "Take time to compare. Nothing is agreed until you accept.",
    image: "/Images/holiday-sales-promotions/step-03-handshake.webp",
    alt: "Handshake agreeing approved business terms",
    tint: "linear-gradient(126deg, #3D7BFF 0%, #0E0628 100%)",
  },
  {
    step: "04",
    title: "See the saving on your bills",
    description:
      "25% off eligible recurring charges for the first 6 months, then standard price.",
    image: "/Images/holiday-sales-promotions/step-04-billing.webp",
    alt: "Person reviewing business bills on a laptop",
    tint: "linear-gradient(126deg, #1FB58F 0%, #0E0628 100%)",
  },
] as const;

export default function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#F5F3FF_0%,#FFFFFF_100%)] px-4 py-14 sm:px-8 lg:px-10 lg:py-[56px]">
      {/* Decorative right ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-12 hidden items-start gap-4 lg:flex"
      >
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-steps-short.svg"
          alt=""
          width={37}
          height={124}
        />
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-steps-tall.svg"
          alt=""
          width={37}
          height={187}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="flex items-center justify-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              04
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              HOW IT WORKS
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            From quote to{" "}
            <span className="text-[#A3237D]">first bill</span>
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#1E1B2E] sm:text-[17px]">
            This offer is arranged with our business sales team.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className="relative flex h-[402px] flex-col justify-end overflow-hidden rounded-[28px] p-6"
              style={{ backgroundImage: item.tint }}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 287px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(14,6,40,0.96) 35%, rgba(14,6,40,0.1) 100%)",
                }}
              />

              <div className="relative z-10 flex flex-col">
                <span
                  aria-hidden="true"
                  className="text-[64px] leading-none font-extrabold text-transparent [-webkit-text-stroke:2px_#FFFFFF]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {item.step}
                </span>
                <h3
                  className="mt-1.5 text-[20px] leading-[1.2] font-extrabold text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-white/85">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
