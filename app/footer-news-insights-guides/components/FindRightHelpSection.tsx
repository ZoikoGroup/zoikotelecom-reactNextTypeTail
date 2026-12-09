"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const intentOptions = [
  "Understand something",
  "Compare options",
  "Set something up",
  "Fix a problem",
] as const;

const serviceOptions = ["Mobile", "Broadband", "Voice", "Business"] as const;

type Recommendation = {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
};

function getRecommendation(intent: string, service: string): Recommendation {
  if (intent === "Fix a problem") {
    return {
      title: "Troubleshoot a service",
      description:
        "Follow safe step-by-step checks for connection, signal, or account issues before getting in touch.",
      ctaLabel: "Go to Technical Support →",
      href: "/support-troubleshoot-a-service",
    };
  }
  if (service === "Mobile") {
    return {
      title: intent === "Set something up" ? "eSIM & mobile setup" : "Mobile plans & roaming",
      description:
        "Check device compatibility, eSIM guidance, and international roaming details on our mobile pages.",
      ctaLabel:
        intent === "Set something up"
          ? "Read on the eSIM page →"
          : "Explore Mobile Plans →",
      href: intent === "Set something up" ? "/esim" : "/ee-mobile-plans",
    };
  }
  if (service === "Broadband") {
    return {
      title:
        intent === "Compare options"
          ? "Compare broadband plans"
          : "Full Fibre & Ultrafast guidance",
      description:
        "Learn how full fibre differs from part fibre, what affects Wi-Fi speed, and compare packages.",
      ctaLabel: "Read on the Full Fibre page →",
      href: "/footer-broadband-full-fibre",
    };
  }
  if (service === "Voice") {
    return {
      title: "Landlines & digital voice",
      description:
        "Explore home phone, virtual numbers, and digital voice options across Zoiko Telecom.",
      ctaLabel: "Explore Landlines & Voice →",
      href: "/landlines",
    };
  }
  if (service === "Business") {
    return {
      title: "Business connectivity solutions",
      description:
        "Explore business fibre, mobile, and unified communications guidance for teams and sites.",
      ctaLabel: "Explore Business Solutions →",
      href: "/business-solutions",
    };
  }
  if (intent === "Compare options") {
    return {
      title: "Compare broadband & mobile",
      description:
        "Compare our Full Fibre, Ultrafast Broadband, and SIM-only plans side by side.",
      ctaLabel: "Compare Broadband Plans →",
      href: "/footer-bb-broadband-plans",
    };
  }
  return {
    title: "Help Centre & FAQs",
    description:
      "Browse our Help Centre for plain-English answers across mobile, broadband, billing, and setup.",
    ctaLabel: "Visit Help Centre →",
    href: "/help-center-faqs",
  };
}

export default function FindRightHelpSection() {
  const [intent, setIntent] = useState<string>("");
  const [service, setService] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const recommendation = getRecommendation(intent, service);

  return (
    <section
      id="finder"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background: "linear-gradient(180deg, #F2F6FF 0%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
        {/* Header */}
        <div className="flex flex-col gap-[9px]">
          <p className="flex items-center gap-3">
            <span
              className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              04
            </span>
            <span
              className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Find the right help
            </span>
          </p>

          <h2
            className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            What do you <span className="text-[#A3237D]">want to do?</span>
          </h2>

          <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
            Answer two quick questions and we’ll point you to the best place on
            our site today.
          </p>
        </div>

        {/* Split Finder Form + Suggested Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#E3E8F4] lg:grid-cols-2">
          {/* Left Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 bg-[#F3F3F3] p-7"
          >
            <fieldset className="flex flex-col gap-2">
              <legend
                className="pb-px text-[14px] font-extrabold text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                I want to…
              </legend>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                {intentOptions.map((option) => {
                  const checked = intent === option;
                  return (
                    <label
                      key={option}
                      className={`flex h-[52px] cursor-pointer items-center gap-[10px] rounded-[14px] border px-[14px] text-[13.5px] font-bold text-[#0A1446] transition ${
                        checked
                          ? "border-[#1FB58F] bg-[#E9FBF5]"
                          : "border-[#E3E8F4] bg-white hover:border-[#C5CEE8]"
                      }`}
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      <input
                        type="radio"
                        name="help-intent"
                        value={option}
                        checked={checked}
                        onChange={() => setIntent(option)}
                        className="h-[13px] w-[13px] shrink-0 accent-[#1FB58F]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-2 pb-4">
              <legend
                className="pb-px text-[14px] font-extrabold text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                It’s about…{" "}
                <span className="text-[13px] font-semibold text-[#5A6283]">
                  (optional)
                </span>
              </legend>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                {serviceOptions.map((option) => {
                  const checked = service === option;
                  return (
                    <label
                      key={option}
                      className={`flex h-[52px] cursor-pointer items-center gap-[10px] rounded-[14px] border px-[14px] text-[13.5px] font-bold text-[#0A1446] transition ${
                        checked
                          ? "border-[#3D7BFF] bg-[#EAF1FF]"
                          : "border-[#E3E8F4] bg-white hover:border-[#C5CEE8]"
                      }`}
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      <input
                        type="radio"
                        name="help-service"
                        value={option}
                        checked={checked}
                        onChange={() => setService(option)}
                        className="h-[13px] w-[13px] shrink-0 accent-[#3D7BFF]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center rounded-full px-[26px] py-[15px] text-[15px] font-bold text-white transition hover:brightness-110"
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  background:
                    "linear-gradient(90deg, #1FB58F 0%, #3D7BFF 100%)",
                }}
              >
                Show me where to go
              </button>
            </div>
          </form>

          {/* Right Suggested Panel */}
          <div
            aria-live="polite"
            className="relative flex min-h-[340px] flex-col justify-start overflow-hidden p-7 text-white lg:min-h-[449px]"
            style={{
              background: "linear-gradient(156deg, #0A1446 0%, #123A5E 100%)",
            }}
          >
            <Image
              src="/Images/footer-news-insights-guides/finder-suggested-bg.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-black/40"
            />

            <Image
              src="/Images/footer-news-insights-guides/icons/finder-watermark.svg"
              alt=""
              width={230}
              height={230}
              className="pointer-events-none absolute -bottom-4 -right-4 h-[230px] w-[230px] opacity-35"
            />

            <div className="relative z-10 flex max-w-[515px] flex-col">
              <p
                className="pb-px text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#9FF0D8]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Suggested
              </p>

              <h3
                className="pb-2 pt-1.5 text-[23px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {submitted
                  ? recommendation.title
                  : "Your best starting point"}
              </h3>

              <p className="text-[14px] leading-[22.4px] text-white/88">
                {submitted
                  ? recommendation.description
                  : "Choose an option and we’ll suggest a page. This isn’t a live check of your service or address."}
              </p>

              {submitted && (
                <div className="pt-5">
                  <Link
                    href={recommendation.href}
                    className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#0A1446] transition hover:bg-[#9FF0D8]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {recommendation.ctaLabel}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
