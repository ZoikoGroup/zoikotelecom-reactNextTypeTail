import Image from "next/image";

const INCLUDED_ITEMS = [
  "Recurring business broadband charges",
  "Recurring hosted voice charges",
  "On a new contract we approve, as shown on your quote",
] as const;

const NOT_INCLUDED_ITEMS = [
  "Hardware, such as routers and phones",
  "Installation and set-up charges",
  "Leased lines",
  "Wholesale services",
  "Third-party costs",
] as const;

export default function WhatsCoveredSection() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#F5F3FF_0%,#FFFFFF_100%)] px-4 py-14 sm:px-8 lg:px-10 lg:py-[56px]">
      {/* Floating SAVE 25% medallion on top left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-10 hidden h-[208px] w-[208px] items-center justify-center rounded-full bg-[linear-gradient(180deg,#FFE1AC_0%,#FFA300_100%)] shadow-[0_18px_40px_rgba(255,163,0,0.22)] lg:flex"
      >
        <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#D09428]/20 text-center">
          <span
            className="text-[14px] font-bold tracking-[0.06em] text-black uppercase"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            SAVE
          </span>
          <span
            className="mt-1 text-[48px] leading-none font-extrabold text-[#3A2200]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            25%
          </span>
        </div>
      </div>

      {/* Decorative ribbons on top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-10 hidden items-start gap-5 lg:flex"
      >
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-right-short.svg"
          alt=""
          width={39}
          height={124}
        />
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-right-tall.svg"
          alt=""
          width={39}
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
              02
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              WHAT’S COVERED
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Included and{" "}
            <span className="text-[#A3237D]">not included</span>
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#1E1B2E] sm:text-[17px]">
            The discount applies only to eligible recurring charges.
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Included card */}
          <article className="flex flex-col overflow-hidden rounded-[32px] border border-[#E3E8F4] bg-white shadow-[0_10px_20px_rgba(0,0,0,0.08)]">
            <div className="relative h-[220px] w-full bg-[linear-gradient(159deg,#1FB58F_0%,#0E0628_100%)]">
              <Image
                src="/Images/holiday-sales-promotions/included-router.webp"
                alt="Broadband router included on qualifying business services"
                fill
                sizes="(min-width: 1024px) 588px, 100vw"
                className="object-cover opacity-80"
              />
              <span className="absolute -bottom-[26px] left-6 z-10 flex h-[60px] w-[60px] items-center justify-center rounded-[18px] border-[5px] border-white bg-[#1FB58F]">
                <Image
                  src="/Images/holiday-sales-promotions/icons/badge-included.svg"
                  alt=""
                  width={26}
                  height={26}
                />
              </span>
            </div>

            <div className="p-[30px] pt-[42px]">
              <h3
                className="text-[24px] font-extrabold tracking-[-0.01em] text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Included
              </h3>

              <ul className="mt-3 flex flex-col gap-3">
                {INCLUDED_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#E3F8EF]">
                      <Image
                        src="/Images/holiday-sales-promotions/icons/list-check-green.svg"
                        alt=""
                        width={14}
                        height={14}
                      />
                    </span>
                    <span className="text-[14.5px] leading-[1.6] text-[#1E1B2E]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Not included card */}
          <article className="flex flex-col overflow-hidden rounded-[32px] border border-[#E3E8F4] bg-white shadow-[0_10px_20px_rgba(0,0,0,0.08)]">
            <div className="relative h-[220px] w-full bg-[linear-gradient(159deg,#B32C2C_0%,#0E0628_100%)]">
              <Image
                src="/Images/holiday-sales-promotions/not-included-hardware.webp"
                alt="Network hardware cables excluded from recurring discount"
                fill
                sizes="(min-width: 1024px) 588px, 100vw"
                className="object-cover opacity-80"
              />
              <span className="absolute -bottom-[26px] left-6 z-10 flex h-[60px] w-[60px] items-center justify-center rounded-[18px] border-[5px] border-white bg-[#B32C2C]">
                <Image
                  src="/Images/holiday-sales-promotions/icons/badge-not-included.svg"
                  alt=""
                  width={26}
                  height={26}
                />
              </span>
            </div>

            <div className="p-[30px] pt-[42px]">
              <h3
                className="text-[24px] font-extrabold tracking-[-0.01em] text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Not included
              </h3>

              <ul className="mt-3 flex flex-col gap-3">
                {NOT_INCLUDED_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#FDE8E8]">
                      <Image
                        src="/Images/holiday-sales-promotions/icons/list-cross-red.svg"
                        alt=""
                        width={14}
                        height={14}
                      />
                    </span>
                    <span className="text-[14.5px] leading-[1.6] text-[#1E1B2E]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
