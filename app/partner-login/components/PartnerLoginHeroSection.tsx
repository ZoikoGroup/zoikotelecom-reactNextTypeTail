"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Info, Lock } from "lucide-react";

const heroContent = {
  id: "partner-login-hero",
  eyebrow: "PARTNERS",
  headingPrefix: "Partner ",
  headingAccent: "Login",
  description:
    "Secure sign-in for approved Zoiko partners. Access is by invitation — applying to become a partner doesn’t create a sign-in.",
  bgImage: "/Images/partner/1.png",
  bgAlt:
    "Modern glass-walled office corridor and workspace under dark indigo and violet lighting",
  primaryCta: {
    label: "How partner access works",
    href: "#how-partner-access-works",
  },
  secondaryCta: {
    label: "Become a Partner",
    href: "/partners/apply",
  },
  statusChips: [
    { id: "invitation-only", label: "Invitation only", icon: Check },
    { id: "not-live-yet", label: "Sign-in not live yet", icon: Info },
  ],
  previewBanner: "Preview of how sign-in will work — not live yet",
  browser: {
    urlLabel: "partner sign-in · secure",
    brandLabel: "ZOIKO",
    sidebarTitle: "Partner\nsign-in",
    sidebarNote: "For approved partners, by invitation only.",
    stepEyebrow: "STEP 1 OF 3",
    stepTitle: "Enter your work email",
    stepSubtitle: "The address your invitation was sent to.",
    inputLabel: "Work email",
    inputPlaceholder: "you@yourcompany.co.uk",
    submitLabel: "Continue",
    previewFeedback:
      "Sign-in preview only — partner login is not live yet. Access requires an approved partner invitation.",
  },
} as const;

interface PreviewStepItem {
  number: string;
  title: string;
  subtitle: string;
  badgeClass: string;
}

const previewSteps: readonly PreviewStepItem[] = [
  {
    number: "1",
    title: "Work email",
    subtitle: "From your invite",
    badgeClass: "bg-[#9d175d] text-white",
  },
  {
    number: "2",
    title: "Passkey",
    subtitle: "Or approved two-step",
    badgeClass: "bg-[#6d28d9] text-white",
  },
  {
    number: "3",
    title: "Organisation",
    subtitle: "Then partner home",
    badgeClass: "bg-[#2563eb] text-white",
  },
] as const;

export default function PartnerLoginHeroSection() {
  const [workEmail, setWorkEmail] = useState("you@yourcompany.co.uk");
  const [showPreviewNote, setShowPreviewNote] = useState(false);

  const handlePreviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowPreviewNote(true);
  };

  return (
    <section
      id={heroContent.id}
      className="relative w-full overflow-hidden bg-[#120d26] px-4 py-14 text-white sm:px-8 lg:px-12 lg:py-16"
    >
      {/* Background office photo & dark indigo-violet overlay */}
      <div className="absolute inset-0">
        <Image
          src={heroContent.bgImage}
          alt={heroContent.bgAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0a21]/95 via-[#161032]/82 to-[#231a42]/68" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d091f]/75 via-transparent to-[#0d091f]/85" />
      </div>

      <div className="relative mx-auto max-w-[1120px]">
        {/* Top-right amber preview pill */}
        <div className="mb-5 flex justify-start lg:justify-end">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a359]/45 bg-[#3d2d23]/75 px-3.5 py-1.5 text-[10.5px] font-semibold text-[#f8d79b] backdrop-blur-md">
            <Info
              className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#f5b95f]"
              aria-hidden="true"
            />
            <span>{heroContent.previewBanner}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left hero copy & actions */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#c4b5fd]">
              <span
                aria-hidden="true"
                className="inline-block h-[1.5px] w-7 bg-[#a78bfa]"
              />
              <span>{heroContent.eyebrow}</span>
            </p>

            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
              {heroContent.headingPrefix}
              <span className="text-[#c4b5fd]">
                {heroContent.headingAccent}
              </span>
            </h1>

            <p className="mt-4 max-w-[410px] text-[13.5px] leading-[1.6] text-white/80">
              {heroContent.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={heroContent.primaryCta.href}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12px] font-bold text-white shadow-[0_10px_26px_rgba(226,24,125,0.45)] transition hover:brightness-110"
              >
                <span>{heroContent.primaryCta.label}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={heroContent.secondaryCta.href}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-white/25 bg-white/[0.04] px-5 text-[12px] font-bold text-white/95 transition hover:border-white/45 hover:bg-white/[0.09]"
              >
                {heroContent.secondaryCta.label}
              </Link>
            </div>

            {/* Bottom status chips */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {heroContent.statusChips.map((chip) => {
                const Icon = chip.icon;

                return (
                  <span
                    key={chip.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10px] font-semibold text-white/80 backdrop-blur-xs"
                  >
                    <Icon
                      className="h-3 w-3 stroke-[2.3] text-[#f472b6]"
                      aria-hidden="true"
                    />
                    <span>{chip.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Right interactive sign-in browser preview + 3 step cards */}
          <div className="lg:col-span-7">
            {/* Browser window card */}
            <div className="overflow-hidden rounded-[22px] border border-white/15 bg-white shadow-[0_24px_60px_rgba(6,4,18,0.55)]">
              {/* Browser top chrome bar */}
              <div className="flex items-center gap-3 border-b border-[#e5e7eb] bg-[#f3f4f6] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                </div>

                <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[10px] font-medium text-[#64748b] shadow-2xs">
                  <Lock
                    className="h-2.5 w-2.5 shrink-0 stroke-[2.2] text-[#64748b]"
                    aria-hidden="true"
                  />
                  <span>{heroContent.browser.urlLabel}</span>
                </div>
              </div>

              {/* Split browser content */}
              <div className="grid grid-cols-1 sm:grid-cols-12">
                {/* Left gradient panel */}
                <div className="flex flex-col justify-between bg-gradient-to-b from-[#7c3aed] via-[#a21caf] to-[#db2777] p-6 text-white sm:col-span-4 sm:min-h-[275px]">
                  <div>
                    <p className="text-[8px] font-extrabold uppercase tracking-[0.2em] text-white/80">
                      {heroContent.browser.brandLabel}
                    </p>
                    <p className="mt-2 whitespace-pre-line text-[20px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
                      {heroContent.browser.sidebarTitle}
                    </p>
                  </div>

                  <p className="mt-8 text-[9.5px] leading-[1.45] text-white/85">
                    {heroContent.browser.sidebarNote}
                  </p>
                </div>

                {/* Right form preview panel */}
                <div className="flex flex-col justify-center bg-white p-6 text-[#0c1438] sm:col-span-8 sm:px-7 sm:py-7">
                  <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#7c3aed]">
                    {heroContent.browser.stepEyebrow}
                  </p>

                  <h2 className="mt-1 text-[18px] font-extrabold tracking-[-0.02em] text-[#0c1438]">
                    {heroContent.browser.stepTitle}
                  </h2>

                  <p className="mt-0.5 text-[10.5px] text-[#64748b]">
                    {heroContent.browser.stepSubtitle}
                  </p>

                  <form onSubmit={handlePreviewSubmit} className="mt-4">
                    <label
                      htmlFor="partner-preview-work-email"
                      className="block text-[9.5px] font-extrabold text-[#0c1438]"
                    >
                      {heroContent.browser.inputLabel}
                    </label>

                    <div className="mt-1.5 flex items-center rounded-xl border-2 border-[#60a5fa] bg-white px-3.5 py-2 shadow-[0_0_0_3px_rgba(96,165,250,0.16)]">
                      <input
                        id="partner-preview-work-email"
                        type="email"
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder={heroContent.browser.inputPlaceholder}
                        className="w-full bg-transparent text-[11.5px] font-medium text-[#0c1438] outline-none placeholder:text-[#94a3b8]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-3.5 flex h-10 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#e1187d] via-[#b81d98] to-[#7c3aed] px-4 text-[11.5px] font-extrabold text-white shadow-sm transition hover:brightness-110"
                    >
                      {heroContent.browser.submitLabel}
                    </button>

                    {showPreviewNote && (
                      <p className="mt-2.5 rounded-lg bg-[#fdf2f8] px-3 py-1.5 text-[9.5px] font-medium leading-snug text-[#9d175d]">
                        {heroContent.browser.previewFeedback}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>

            {/* Bottom 3 step tiles */}
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {previewSteps.map((step) => (
                <div
                  key={step.number}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] px-3.5 py-3 backdrop-blur-md"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${step.badgeClass}`}
                  >
                    {step.number}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-extrabold leading-tight text-white">
                      {step.title}
                    </p>
                    <p className="mt-0.5 truncate text-[9px] text-white/65">
                      {step.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
