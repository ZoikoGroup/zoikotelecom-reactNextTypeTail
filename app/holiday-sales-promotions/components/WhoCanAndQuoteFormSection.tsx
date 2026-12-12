"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

const WHO_CAN_ITEMS = [
  "New business customers, unless we tell you otherwise",
  "One offer per account",
  "Can’t be combined with other offers",
  "No cash alternative",
  "Existing contracted discounts are still honoured",
  "Subject to a written quote and our approval",
] as const;

const QUOTE_SHOWS_ITEMS = [
  {
    title: "The real price",
    description:
      "The standard price and the discounted price, so you can see the actual amounts due.",
  },
  {
    title: "Price rises",
    description: "Any scheduled price rises, shown in pounds and pence.",
  },
  {
    title: "Renewal",
    description: "When your contract ends and what you’ll pay after that.",
  },
  {
    title: "Contract summary",
    description:
      "A summary of the key terms before you agree, where required.",
  },
  {
    title: "Cancelling",
    description: "Your cancellation rights and any charges.",
  },
  {
    title: "Refunds",
    description: "How refunds work, if they apply.",
  },
] as const;

const ADVISER_BENEFITS = [
  {
    icon: "/Images/holiday-sales-promotions/icons/quote-benefit-1.svg",
    text: "A written quote, with no obligation",
  },
  {
    icon: "/Images/holiday-sales-promotions/icons/quote-benefit-2.svg",
    text: "Checked for each of your sites",
  },
  {
    icon: "/Images/holiday-sales-promotions/icons/quote-benefit-3.svg",
    text: "A person, not an automated decision",
  },
] as const;

export default function WhoCanAndQuoteFormSection() {
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [postcode, setPostcode] = useState("");
  const [sites, setSites] = useState("");
  const [broadbandSelected, setBroadbandSelected] = useState(true);
  const [voiceSelected, setVoiceSelected] = useState(false);
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!businessName.trim() || !contactName.trim() || !workEmail.trim() || !consent) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      {/* Eligibility & Quote Transparency Split */}
      <section className="bg-white px-4 py-12 sm:px-8 lg:px-10 lg:py-14">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 overflow-hidden rounded-[32px] lg:grid-cols-2">
          {/* Left: Who can get it */}
          <div className="flex flex-col justify-between rounded-t-[32px] border border-[#E3E8F4] bg-white p-7 sm:p-9 lg:rounded-t-none lg:rounded-l-[32px]">
            <div>
              <h3
                className="text-[24px] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[26px]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Who can get it
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#1E1B2E]">
                Please check these before you request a quote.
              </p>

              <ul className="mt-5 flex flex-col gap-3">
                {WHO_CAN_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Image
                      src="/Images/holiday-sales-promotions/icons/who-can-check.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="mt-0.5 shrink-0"
                    />
                    <span className="text-[15px] leading-[1.6] text-[#3A4268]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-6 h-[150px] w-full overflow-hidden rounded-[20px] bg-[linear-gradient(164deg,#E0127C_0%,#FFB84D_100%)]">
              <Image
                src="/Images/holiday-sales-promotions/who-can-colleagues.webp"
                alt="Business colleagues collaborating at the office"
                fill
                sizes="(min-width: 1024px) 528px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: What your quote will show */}
          <div className="relative overflow-hidden rounded-b-[32px] bg-[#0A1446] p-7 sm:p-9 lg:rounded-r-[32px] lg:rounded-bl-none">
            <Image
              src="/Images/holiday-sales-promotions/quote-shows-office-bg.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover opacity-[0.18]"
            />

            <div className="relative z-10">
              <h3
                className="text-[24px] font-extrabold tracking-[-0.01em] text-white sm:text-[26px]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                What your quote will show
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-white/85">
                No surprises — you’ll see all of this before you agree.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {QUOTE_SHOWS_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[18px] border border-white/[0.16] bg-white/[0.08] p-4"
                  >
                    <p
                      className="text-[14.5px] font-extrabold text-[#FFD58A]"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-[1.6] text-white">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Request a Quote Section */}
      <section
        id="request-quote"
        className="bg-[#FFF1F8] px-4 py-12 sm:px-8 lg:px-[120px] lg:py-[50px]"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 overflow-hidden rounded-[36px] border border-[#E3E8F4] bg-white shadow-[0_30px_60px_rgba(10,20,70,0.1)] lg:grid-cols-[1fr_1.25fr]">
          {/* Left Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[linear-gradient(153deg,#E0127C_0%,#7B3FE4_61%,#0E0628_100%)] p-8 sm:p-10">
            <Image
              src="/Images/holiday-sales-promotions/quote-adviser-bg.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 533px, 100vw"
              className="object-cover opacity-30"
            />

            <div className="relative z-10">
              <p
                className="text-[11px] font-extrabold tracking-[0.16em] text-[#FFD58A] uppercase"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                REQUEST A QUOTE
              </p>
              <h2
                className="mt-2 text-[28px] leading-[1.15] font-extrabold tracking-[-0.01em] text-white sm:text-[34px]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Tell us about your business
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-white/90">
                Our business sales team will prepare a written quote. Requests
                must be made by 31 January 2027 for the offer.
              </p>

              <ul className="mt-5 flex flex-col gap-3">
                {ADVISER_BENEFITS.map((benefit) => (
                  <li key={benefit.text} className="flex items-center gap-3">
                    <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[12px] bg-white/[0.16]">
                      <Image src={benefit.icon} alt="" width={18} height={18} />
                    </span>
                    <span className="text-[14.5px] leading-[1.6] text-white">
                      {benefit.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-10 flex items-start gap-3 rounded-[18px] border border-white/20 bg-[#0E0628]/70 p-4">
              <Image
                src="/Images/holiday-sales-promotions/icons/quote-security-shield.svg"
                alt=""
                width={22}
                height={22}
                className="mt-0.5 shrink-0"
              />
              <p className="text-[13px] leading-[1.6] text-white/90">
                We’ll never ask for card details, passwords or one-time codes on
                this form.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="p-7 sm:p-10">
            {submitted ? (
              <div className="flex h-full flex-col justify-center rounded-[24px] border border-[#E3E8F4] bg-[#F5F3FF] p-8 text-left">
                <p
                  className="text-[11px] font-extrabold tracking-[0.16em] text-[#7B3FE4] uppercase"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  QUOTE REQUEST PREPARED
                </p>
                <h3
                  className="mt-2 text-[26px] font-extrabold text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Thank you, {contactName}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#3A4466]">
                  Your quote summary for <strong>{businessName}</strong> ({workEmail})
                  is ready. To submit your request directly to our UK business
                  sales team, please email{" "}
                  <a
                    href="mailto:hello@zoikotelecom.com"
                    className="font-bold text-[#7B3FE4] underline"
                  >
                    hello@zoikotelecom.com
                  </a>{" "}
                  or call{" "}
                  <a
                    href="tel:02081544880"
                    className="font-bold text-[#7B3FE4] underline"
                  >
                    020 8154 4880
                  </a>{" "}
                  quoting reference <strong>NY2027-25</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 self-start rounded-[12px] border-2 border-[#0A1446] bg-white px-5 py-2.5 text-[14px] font-bold text-[#0A1446] transition hover:bg-[#F5F7FC]"
                >
                  Edit details
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="quote-business-name"
                    className="text-[13px] font-extrabold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Business name
                  </label>
                  <input
                    id="quote-business-name"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="h-[50px] w-full rounded-[14px] border-2 border-[#D6DDEE] bg-white px-4 text-[14.5px] font-semibold text-[#0A1446] focus:border-[#7B3FE4] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="quote-your-name"
                    className="text-[13px] font-extrabold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Your name
                  </label>
                  <input
                    id="quote-your-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="h-[50px] w-full rounded-[14px] border-2 border-[#D6DDEE] bg-white px-4 text-[14.5px] font-semibold text-[#0A1446] focus:border-[#7B3FE4] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="quote-work-email"
                    className="text-[13px] font-extrabold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Work email
                  </label>
                  <input
                    id="quote-work-email"
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    className="h-[50px] w-full rounded-[14px] border-2 border-[#D6DDEE] bg-white px-4 text-[14.5px] font-semibold text-[#0A1446] focus:border-[#7B3FE4] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="quote-phone"
                    className="text-[13px] font-extrabold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Phone{" "}
                    <span className="font-semibold text-[#5B6480]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-[50px] w-full rounded-[14px] border-2 border-[#D6DDEE] bg-white px-4 text-[14.5px] font-semibold text-[#0A1446] focus:border-[#7B3FE4] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="quote-postcode"
                    className="text-[13px] font-extrabold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Main site postcode
                  </label>
                  <input
                    id="quote-postcode"
                    type="text"
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="h-[50px] w-full rounded-[14px] border-2 border-[#D6DDEE] bg-white px-4 text-[14.5px] font-semibold text-[#0A1446] focus:border-[#7B3FE4] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="quote-sites"
                    className="text-[13px] font-extrabold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Number of sites
                  </label>
                  <select
                    id="quote-sites"
                    value={sites}
                    onChange={(e) => setSites(e.target.value)}
                    className="h-[50px] w-full rounded-[14px] border-2 border-[#D6DDEE] bg-white px-4 text-[14.5px] font-semibold text-[#0A1446] focus:border-[#7B3FE4] focus:outline-none"
                  >
                    <option value="">Choose</option>
                    <option value="1">1 site</option>
                    <option value="2-5">2–5 sites</option>
                    <option value="6-20">6–20 sites</option>
                    <option value="20+">20+ sites</option>
                  </select>
                </div>

                <fieldset className="flex flex-col gap-2 sm:col-span-2">
                  <legend
                    className="text-[13px] font-extrabold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Services you’re interested in
                  </legend>
                  <div className="flex flex-wrap gap-2.5">
                    <label className="flex cursor-pointer items-center gap-2.5 rounded-[14px] border-2 border-[#D6DDEE] bg-white px-4 py-3 text-[14px] font-bold text-[#0A1446]">
                      <input
                        type="checkbox"
                        checked={broadbandSelected}
                        onChange={(e) => setBroadbandSelected(e.target.checked)}
                        className="h-[18px] w-[18px] accent-[#7B3FE4]"
                      />
                      <span>Business broadband</span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-2.5 rounded-[14px] border-2 border-[#D6DDEE] bg-white px-4 py-3 text-[14px] font-bold text-[#0A1446]">
                      <input
                        type="checkbox"
                        checked={voiceSelected}
                        onChange={(e) => setVoiceSelected(e.target.checked)}
                        className="h-[18px] w-[18px] accent-[#7B3FE4]"
                      />
                      <span>Hosted voice</span>
                    </label>
                  </div>
                </fieldset>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label
                    htmlFor="quote-notes"
                    className="text-[13px] font-extrabold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Anything else?{" "}
                    <span className="font-semibold text-[#5B6480]">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-[14px] border-2 border-[#D6DDEE] bg-white p-3.5 text-[14.5px] font-medium text-[#0A1446] focus:border-[#7B3FE4] focus:outline-none"
                  />
                  <p className="text-[12.5px] leading-[1.6] text-[#5B6480]">
                    Please don’t include card or bank details.
                  </p>
                </div>

                <label className="flex cursor-pointer items-start gap-3 py-1 sm:col-span-2">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-[18px] w-[18px] shrink-0 rounded border-[#767676] accent-[#7B3FE4]"
                  />
                  <span className="text-[13.5px] leading-[1.5] font-semibold text-[#5B6480]">
                    I understand Zoiko Telecom will use these details to prepare
                    a quote, as described in the{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-bold text-[#7B3FE4] underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  className="h-[56px] w-full cursor-pointer rounded-full bg-[linear-gradient(90deg,#E0127C_0%,#7B3FE4_100%)] text-[16px] font-extrabold text-white transition hover:brightness-105 sm:col-span-2"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Request my quote
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
