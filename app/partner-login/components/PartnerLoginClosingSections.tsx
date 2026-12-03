"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronRight,
  Eye,
  Home,
  Lock,
  MessageSquare,
  Plus,
  Users,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 02: Getting Access - From approval to sign-in                      */
/* -------------------------------------------------------------------------- */

const gettingAccessContent = {
  id: "from-approval-to-sign-in",
  step: "02",
  eyebrow: "GETTING ACCESS",
  headingPrefix: "From approval ",
  headingAccent: "to sign-in",
  description:
    "Access is granted step by step — never just because an email address matches.",
  bgImage: "/Images/partner/2.jpg",
  bgAlt:
    "Close-up of syntax-highlighted source code on a dark screen under purple and magenta lighting",
} as const;

interface AccessStepItem {
  id:
    | "approved"
    | "invitation"
    | "verify"
    | "secure-it"
    | "your-role"
    | "partner-home";
  title: string;
  description: string;
  icon: LucideIcon;
  cardClass: string;
}

const accessSteps: readonly AccessStepItem[] = [
  {
    id: "approved",
    title: "Approved",
    description: "Your partner application is approved.",
    icon: Check,
    cardClass: "bg-[#e1187d] text-white ring-4 ring-white/15",
  },
  {
    id: "invitation",
    title: "Invitation",
    description: "A one-use invite that expires.",
    icon: MessageSquare,
    cardClass: "bg-[#7c3aed] text-white ring-4 ring-white/15",
  },
  {
    id: "verify",
    title: "Verify",
    description: "We confirm you and your organisation.",
    icon: Users,
    cardClass: "bg-[#2563eb] text-white ring-4 ring-white/15",
  },
  {
    id: "secure-it",
    title: "Secure it",
    description: "Set up a passkey or two-step.",
    icon: Lock,
    cardClass: "bg-[#9d1777] text-white ring-4 ring-white/15",
  },
  {
    id: "your-role",
    title: "Your role",
    description: "See exactly what you can access.",
    icon: Eye,
    cardClass: "bg-[#f59e0b] text-white ring-4 ring-white/15",
  },
  {
    id: "partner-home",
    title: "Partner home",
    description: "Only approved tools appear.",
    icon: Home,
    cardClass: "bg-[#67e8f9] text-[#0c1438] ring-4 ring-white/15",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section: Organisations & Roles - Work across your organisations            */
/* -------------------------------------------------------------------------- */

const organisationsContent = {
  id: "work-across-your-organisations",
  badge: "ORGANISATIONS & ROLES",
  heading: "Work across your organisations",
  description:
    "If you’re authorised for more than one partner organisation, you’ll choose which one to work in — and it stays visible on screen.",
  image: "/Images/partner/3.png",
  alt: "Team collaborating around laptops at a wooden table",
  checklist: [
    "Only organisations you’re verified for",
    "Switching clears the previous organisation’s data",
    "Tools appear only when they’re approved and live",
    "Your role decides what you can see and do",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 03: Recovery - Lost access or a new device?                        */
/* -------------------------------------------------------------------------- */

const recoveryContent = {
  id: "lost-access-or-a-new-device",
  step: "03",
  eyebrow: "RECOVERY",
  headingPrefix: "Lost access ",
  headingAccent: "or a new device?",
  description:
    "Recovery is designed so no one can use it to get into your account.",
} as const;

interface RecoveryCardItem {
  id: "reset-your-sign-in" | "lost-your-second-step" | "account-on-hold";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const recoveryCards: readonly RecoveryCardItem[] = [
  {
    id: "reset-your-sign-in",
    eyebrow: "FORGOTTEN",
    eyebrowClass: "text-[#e1187d]",
    title: "Reset your sign-in",
    description:
      "You’ll get the same message whether or not an account exists — to protect everyone.",
    image: "/Images/partner/4.png",
    alt: "Open laptop and desktop monitor on a wooden desk with small indoor plants",
  },
  {
    id: "lost-your-second-step",
    eyebrow: "NEW DEVICE",
    eyebrowClass: "text-[#7c3aed]",
    title: "Lost your second step",
    description:
      "Resetting two-step needs extra identity checks and may need approval.",
    image: "/Images/partner/5.png",
    alt: "Modern glass-walled office workspace with a laptop on a long white desk beside an indoor plant",
  },
  {
    id: "account-on-hold",
    eyebrow: "SUSPENDED",
    eyebrowClass: "text-[#2563eb]",
    title: "Account on hold",
    description:
      "Contact the partner team — they’ll never ask for your password.",
    image: "/Images/partner/6.png",
    alt: "Black-and-white view of two colleagues discussing work over laptops at a desk",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section: Stay Secure - Keeping your access safe                            */
/* -------------------------------------------------------------------------- */

const staySecureContent = {
  id: "keeping-your-access-safe",
  badge: "STAY SECURE",
  heading: "Keeping your access safe",
  image: "/Images/partner/7.png",
  alt: "Hands holding a payment card while typing on a silver laptop keyboard",
  checklist: [
    "We’ll never ask for your password by email, chat or phone",
    "You’ll be told about security changes to your account",
    "Review your signed-in devices and sign out of any you don’t recognise",
    "Always sign out on shared computers",
  ],
  warningNotice:
    "Got a message asking you to sign in through a link? Go to the partner sign-in page directly instead.",
} as const;

/* -------------------------------------------------------------------------- */
/* Section 04: Wrong Place? - Looking for something else?                     */
/* -------------------------------------------------------------------------- */

const wrongPlaceContent = {
  id: "looking-for-something-else",
  step: "04",
  eyebrow: "WRONG PLACE?",
  headingPrefix: "Looking for ",
  headingAccent: "something else?",
  cards: [
    {
      id: "not-a-partner-yet",
      title: "Not a partner yet?",
      description:
        "Apply to become a Zoiko partner. Applying doesn’t create a sign-in — approved partners are invited.",
      icon: Users,
      iconBgClass: "bg-[#e1187d] text-white",
      cta: {
        label: "Become a Partner",
        href: "/partners/apply",
      },
    },
    {
      id: "a-zoiko-customer",
      title: "A Zoiko customer?",
      description:
        "Personal and business customers sign in to MyZoiko — it’s separate from partner sign-in.",
      icon: Home,
      iconBgClass: "bg-[#2f6df6] text-white",
      cta: {
        label: "Go to MyZoiko",
        href: "/myzoiko",
      },
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 05: Partner Login FAQs                                             */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "partner-login-faqs",
  step: "05",
  eyebrow: "QUESTIONS",
  headingPrefix: "Partner Login ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "sign-in-to-partner-area-now"
    | "applied-to-become-a-partner"
    | "use-myzoiko-customer-login"
    | "which-sign-in-methods-available"
    | "lose-phone-or-security-key"
    | "work-with-more-than-one-organisation";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "sign-in-to-partner-area-now",
    question: "Can I sign in to the partner area now?",
    answer:
      "Partner sign-in isn’t live yet, so there’s nothing to enter on this page right now. Once live, access is granted step by step by invitation for approved partners.",
  },
  {
    id: "applied-to-become-a-partner",
    question: "I’ve applied to become a partner. Can I sign in?",
    answer:
      "No. Applying to become a partner doesn’t automatically create a sign-in. Once your partner application is approved, you’ll receive a one-use expiring invitation to verify and set up your access.",
  },
  {
    id: "use-myzoiko-customer-login",
    question: "Can I use my MyZoiko customer login?",
    answer:
      "No. Personal and business customer accounts use MyZoiko, which is completely separate from approved partner sign-in.",
  },
  {
    id: "which-sign-in-methods-available",
    question: "Which sign-in methods will be available?",
    answer:
      "Only methods approved by our identity team will appear—passkeys (preferred, using your device’s fingerprint, face, or PIN), company single sign-on where approved, or password plus two-step verification as a fallback.",
  },
  {
    id: "lose-phone-or-security-key",
    question: "What if I lose my phone or security key?",
    answer:
      "Resetting your second step on a new device requires extra identity checks and may need approval from our team so no one else can use recovery to access your account.",
  },
  {
    id: "work-with-more-than-one-organisation",
    question:
      "I work with more than one partner organisation. How does that work?",
    answer:
      "If you’re authorised for multiple verified partner organisations, you choose which one to work in after signing in—it stays visible on screen, and switching clears the previous organisation’s data.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 06: Related - Partner pages                                        */
/* -------------------------------------------------------------------------- */

const relatedContent = {
  id: "related-partner-pages-login",
  step: "06",
  eyebrow: "RELATED",
  headingPrefix: "Partner ",
  headingAccent: "pages",
} as const;

interface RelatedCardItem {
  id: "become-a-partner" | "channel-support" | "customer-support";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  cta: {
    label: string;
    href: string;
  };
}

const relatedCards: readonly RelatedCardItem[] = [
  {
    id: "become-a-partner",
    eyebrow: "PARTNERS",
    title: "Become a Partner",
    description: "Apply to partner with Zoiko.",
    image: "/Images/partner/8.png",
    alt: "Close-up of two business colleagues shaking hands in a bright meeting room",
    cta: {
      label: "Apply",
      href: "/partners/apply",
    },
  },
  {
    id: "channel-support",
    eyebrow: "PARTNERS",
    title: "Channel Support",
    description: "Help for approved partners.",
    image: "/Images/partner/6.png",
    alt: "Black-and-white view of two colleagues discussing work over laptops at a desk",
    cta: {
      label: "Get support",
      href: "/partners/channel-support",
    },
  },
  {
    id: "customer-support",
    eyebrow: "SUPPORT",
    title: "Customer support",
    description: "Help for Zoiko customers.",
    image: "/Images/partner/5.png",
    alt: "Modern glass-walled office workspace with a laptop on a long white desk beside an indoor plant",
    cta: {
      label: "Get help",
      href: "/support",
    },
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Bottom CTA Banner: Partner access, done securely                           */
/* -------------------------------------------------------------------------- */

const bottomCtaContent = {
  id: "partner-access-done-securely",
  headingPrefix: "Partner access, ",
  headingAccent: "done securely",
  description: "Not a partner yet? Start with an application.",
  primary: {
    label: "Become a Partner",
    href: "/partners/apply",
  },
  secondary: {
    label: "Channel Support",
    href: "/partners/channel-support",
  },
} as const;

export default function PartnerLoginClosingSections() {
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="w-full">
      {/* 1. Section 02: From approval to sign-in (Dark code photo banner) */}
      <section
        id={gettingAccessContent.id}
        className="relative w-full overflow-hidden bg-[#1a112e] px-4 py-16 text-white sm:px-8 lg:px-12"
      >
        <div className="absolute inset-0">
          <Image
            src={gettingAccessContent.bgImage}
            alt={gettingAccessContent.bgAlt}
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1033]/85 via-[#281647]/72 to-[#591548]/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#130c26]/70 via-transparent to-[#120b24]/80" />
        </div>

        <div className="relative mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {gettingAccessContent.step}
              </span>
              <span className="text-[#e8b4d0]">
                {gettingAccessContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[40px] lg:leading-[1.14]">
              {gettingAccessContent.headingPrefix}
              <span className="text-[#f472b6]">
                {gettingAccessContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2 text-[12px] leading-[1.55] text-white/80">
              {gettingAccessContent.description}
            </p>
          </div>

          {/* 6-step horizontal access flow */}
          <div className="relative mt-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-[8%] left-[8%] hidden h-[2px] bg-gradient-to-r from-[#e1187d] via-[#3b82f6] to-[#67e8f9] opacity-85 lg:block"
            />

            <div className="relative z-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
              {accessSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.id}
                    className="flex flex-col items-center text-center"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-md ${step.cardClass}`}
                    >
                      <Icon
                        className="h-4 w-4 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="mt-3.5 text-[12.5px] font-extrabold leading-snug tracking-[-0.01em] text-white">
                      {step.title}
                    </h3>

                    <p className="mt-1 max-w-[145px] text-[9.5px] leading-[1.45] text-white/75">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section: Work across your organisations (Full-bleed split section) */}
      <section id={organisationsContent.id} className="w-full bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left full-bleed team photograph */}
          <div className="relative min-h-[260px] w-full bg-[#1e293b] sm:min-h-[340px] lg:col-span-6 lg:min-h-[380px]">
            <Image
              src={organisationsContent.image}
              alt={organisationsContent.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          {/* Right content area */}
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-6 lg:px-14 lg:py-16">
            <div className="max-w-[460px]">
              <span className="inline-flex items-center rounded-full bg-[#eef2fd] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#2563eb]">
                {organisationsContent.badge}
              </span>

              <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[28px] sm:leading-[1.2]">
                {organisationsContent.heading}
              </h2>

              <p className="mt-2.5 text-[11.5px] leading-[1.55] text-[#4b5563]">
                {organisationsContent.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {organisationsContent.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section 03: Lost access or a new device? + Keeping your access safe (Soft lilac #f8f3fc background) */}
      <section
        id={recoveryContent.id}
        className="w-full bg-gradient-to-b from-[#F6F4FF] to-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Centered header */}
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {recoveryContent.step}
              </span>
              <span className="text-[#9d175d]">{recoveryContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {recoveryContent.headingPrefix}
              <span className="text-[#b81d78]">
                {recoveryContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {recoveryContent.description}
            </p>
          </div>

          {/* 3-column recovery cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {recoveryCards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-[22px] border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
              >
                <div className="relative h-[142px] w-full overflow-hidden bg-[#1e293b]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p
                    className={`text-[8px] font-extrabold uppercase tracking-[0.16em] ${card.eyebrowClass}`}
                  >
                    {card.eyebrow}
                  </p>

                  <h3 className="mt-1.5 text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-[10.5px] leading-[1.55] text-[#4b5563]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Stay Secure split feature card */}
          <article
            id={staySecureContent.id}
            className="mt-10 grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#ece4f5] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12"
          >
            {/* Left photograph column */}
            <div className="relative min-h-[240px] w-full bg-[#1e293b] sm:min-h-[300px] lg:col-span-6">
              <Image
                src={staySecureContent.image}
                alt={staySecureContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right content column */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#b81d78]">
                  {staySecureContent.badge}
                </span>

                <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[26px] sm:leading-[1.2]">
                  {staySecureContent.heading}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {staySecureContent.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[11px] font-medium leading-[1.45] text-[#334155]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom soft pink phishing warning banner */}
                <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#f8d7e8] bg-[#fdf2f8] px-3.5 py-2.5">
                  <AlertTriangle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#b81d78]"
                    aria-hidden="true"
                  />
                  <p className="text-[10px] font-medium leading-snug text-[#831843]">
                    {staySecureContent.warningNotice}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Section 04 + Section 05: Looking for something else? & Partner Login FAQs (White background) */}
      <section
        id={wrongPlaceContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Section 04: Wrong place? */}
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {wrongPlaceContent.step}
              </span>
              <span className="text-[#9d175d]">
                {wrongPlaceContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {wrongPlaceContent.headingPrefix}
              <span className="text-[#b81d78]">
                {wrongPlaceContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {wrongPlaceContent.cards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-[24px] border border-[#eceef6] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:p-8"
                >
                  <div>
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl shadow-xs ${card.iconBgClass}`}
                    >
                      <Icon
                        className="h-4 w-4 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="mt-4 text-[16px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {card.title}
                    </h3>

                    <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link
                      href={card.cta.href}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                    >
                      <span>{card.cta.label}</span>
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Section 05: Partner Login FAQs */}
          <div id={faqsContent.id} className="mt-16">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {faqsContent.step}
                </span>
                <span className="text-[#9d175d]">{faqsContent.eyebrow}</span>
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
                {faqsContent.headingPrefix}
                <span className="text-[#b81d78]">
                  {faqsContent.headingAccent}
                </span>
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
              {faqItems.map((item) => {
                const isOpen = Boolean(openFaqIds[item.id]);

                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-[#e7eaf3] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition hover:border-[#d5dbea]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[13.5px] font-bold leading-snug text-[#0c1438]">
                        {item.question}
                      </span>

                      <Plus
                        className={`h-4 w-4 shrink-0 stroke-[2.2] text-[#e11874] transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#f1f3f9] px-5 py-3.5 text-[12px] leading-[1.6] text-[#4b5563]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Section 06: Related - Partner pages (Soft lilac #f8f3fc background) */}
      <section
        id={relatedContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {relatedContent.step}
              </span>
              <span className="text-[#9d175d]">{relatedContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {relatedContent.headingPrefix}
              <span className="text-[#b81d78]">
                {relatedContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedCards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
              >
                <div className="relative h-[165px] w-full overflow-hidden bg-[#1e293b]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#b81d78]">
                      {card.eyebrow}
                    </p>

                    <h3 className="mt-1.5 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-[11px] leading-[1.55] text-[#4b5563]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link
                      href={card.cta.href}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                    >
                      <span>{card.cta.label}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Banner: Partner access, done securely */}
      <section
        id={bottomCtaContent.id}
        className="relative w-full overflow-hidden bg-[#0c071c] bg-[radial-gradient(ellipse_55%_95%_at_92%_12%,rgba(131,20,88,0.62)_0%,rgba(66,13,56,0.28)_48%,transparent_78%),radial-gradient(ellipse_50%_80%_at_12%_92%,rgba(34,20,78,0.65)_0%,transparent_70%),linear-gradient(115deg,#0f0a24_0%,#140921_55%,#2b0b28_100%)] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-[1120px] flex-col items-stretch justify-between gap-8 md:flex-row md:items-center">
          {/* Left heading & subtext */}
          <div className="max-w-[700px]">
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              {bottomCtaContent.headingPrefix}
              <span className="font-normal italic text-[#f3a8cc]">
                {bottomCtaContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2.5 text-[14px] leading-[1.6] text-white/65 sm:text-[15px]">
              {bottomCtaContent.description}
            </p>
          </div>

          {/* Right stacked buttons */}
          <div className="flex w-full shrink-0 flex-col gap-3 md:w-[272px]">
            <Link
              href={bottomCtaContent.primary.href}
              className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.45)] transition hover:brightness-110"
            >
              <span>{bottomCtaContent.primary.label}</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 stroke-[2.5]"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={bottomCtaContent.secondary.href}
              className="inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-lg border border-white/25 bg-white/[0.03] px-5 text-[13.5px] font-semibold text-white/90 transition hover:border-white/45 hover:bg-white/[0.08]"
            >
              {bottomCtaContent.secondary.label}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
