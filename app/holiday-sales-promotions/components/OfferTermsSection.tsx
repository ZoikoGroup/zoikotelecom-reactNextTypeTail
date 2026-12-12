import Image from "next/image";

const OFFER_TERMS = [
  "The offer is 25% off the first 6 months of eligible recurring business broadband or hosted voice charges on a new contract approved by Zoiko Telecom Ltd. The standard rate applies after that.",
  "You must request a quote between 4 and 31 January 2027 and accept the approved quote by 14 February 2027.",
  "The offer is for new eligible business customers in the UK, unless we confirm otherwise in writing.",
  "Excluded: wholesale services, hardware, installation, leased lines and third-party costs.",
  "One offer per qualifying account. It can’t be combined with any other offer and has no cash alternative. Existing contracted discounts are honoured.",
  "Your quote will show the actual amounts due, any scheduled price rises in pounds and pence, the contract length, the renewal date and price, and your cancellation and refund rights.",
  "Services depend on availability at each site. We don’t promise a connection date until it’s confirmed in writing.",
  "This offer is separate from any offers run by other Zoiko Group brands.",
] as const;

export default function OfferTermsSection() {
  return (
    <section
      id="offer-terms"
      className="relative overflow-hidden bg-[#FFF1F8] px-4 py-14 sm:px-8 lg:px-[120px] lg:py-[50px]"
    >
      {/* Decorative right ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-10 hidden items-start gap-5 lg:flex"
      >
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-terms-short.svg"
          alt=""
          width={39}
          height={124}
        />
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-terms-tall.svg"
          alt=""
          width={39}
          height={187}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div>
          <p className="flex items-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              06
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              TERMS
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Offer <span className="text-[#A3237D]">terms</span>
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#1E1B2E] sm:text-[17px]">
            The full terms, in plain English.
          </p>
        </div>

        <details
          open
          className="group mt-7 rounded-[26px] border border-[#E3E8F4] bg-white"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-[22px] text-[18px] font-extrabold text-[#0A1446] [&::-webkit-details-marker]:hidden">
            <span style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
              New Year 2027 business offer — terms
            </span>
            <span
              aria-hidden="true"
              className="text-[26px] leading-none font-extrabold text-[#E0127C]"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">–</span>
            </span>
          </summary>

          <ol className="list-decimal space-y-2.5 px-6 pb-7 pl-12 text-[14px] leading-[1.6] text-[#26304F]">
            {OFFER_TERMS.map((clause) => (
              <li key={clause}>{clause}</li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  );
}
