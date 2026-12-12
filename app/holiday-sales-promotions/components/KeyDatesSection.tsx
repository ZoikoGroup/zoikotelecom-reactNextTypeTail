import Image from "next/image";

const KEY_DATES = [
  {
    month: "JAN",
    day: "4",
    year: "2027",
    headerBg: "#E0127C",
    title: "Offer opens",
    description:
      "Quote requests made from 4 January can include the offer.",
  },
  {
    month: "JAN",
    day: "31",
    year: "2027",
    headerBg: "#7B3FE4",
    title: "Last day to request a quote",
    description: "Ask for your written quote by 31 January 2027.",
  },
  {
    month: "FEB",
    day: "14",
    year: "2027",
    headerBg: "#3D7BFF",
    title: "Last day to accept",
    description: "Accept your approved quote by 14 February 2027.",
  },
] as const;

export default function KeyDatesSection() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-14 sm:px-8 lg:px-10 lg:py-[56px]">
      {/* Decorative ribbons on top left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-10 hidden items-start gap-5 lg:flex"
      >
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-left-tall.svg"
          alt=""
          width={37}
          height={187}
        />
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-left-short.svg"
          alt=""
          width={37}
          height={124}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="flex items-center justify-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              01
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              KEY DATES
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Three dates to{" "}
            <span className="text-[#A3237D]">remember</span>
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#1E1B2E] sm:text-[17px]">
            All dates are UK time. We won’t extend or restart the offer to
            create urgency.
          </p>
        </div>

        {/* Timeline cards with dashed pink line */}
        <div className="relative mt-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[72px] right-[12%] left-[12%] hidden border-t-[3px] border-dashed border-[#E0127C] lg:block"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-[22px]">
            {KEY_DATES.map((item) => (
              <div
                key={item.title}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-[150px] overflow-hidden rounded-[24px] border border-[#E3E8F4] bg-white shadow-[0_20px_40px_rgba(10,20,70,0.12)]">
                  <div
                    className="py-2 text-center text-[12px] font-extrabold tracking-[0.14em] text-white uppercase"
                    style={{
                      backgroundColor: item.headerBg,
                      fontFamily: "var(--font-poppins), sans-serif",
                    }}
                  >
                    {item.month}
                  </div>
                  <div className="pt-4 pb-1">
                    <span
                      className="text-[60px] leading-none font-extrabold text-[#0A1446]"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      {item.day}
                    </span>
                  </div>
                  <div className="pb-4">
                    <span
                      className="text-[12px] font-extrabold text-[#5B6480]"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      {item.year}
                    </span>
                  </div>
                </div>

                <h3
                  className="mt-4 text-[20px] leading-[1.2] font-extrabold tracking-[-0.01em] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[300px] text-[14px] leading-[1.6] text-[#4A5372]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
