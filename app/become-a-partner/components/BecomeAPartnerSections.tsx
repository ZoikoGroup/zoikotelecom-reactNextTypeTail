"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  FileText,
  Flag,
  GraduationCap,
  HelpCircle,
  Info,
  LifeBuoy,
  Lock,
  Megaphone,
  MessageSquare,
  Plus,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 01: Partnering with Zoiko                                          */
/* -------------------------------------------------------------------------- */

const partneringContent = {
  id: "partnering-with-zoiko",
  step: "01",
  eyebrow: "WHAT PARTNERS CAN ASK ABOUT",
  headingPrefix: "Partnering ",
  headingAccent: "with Zoiko",
  description:
    "Each of these is confirmed with you during review and set out in any agreement — not promised here.",
  notice:
    "Applying starts a review. It isn’t partner approval or a signed agreement — any agreement is handled separately, after review.",
} as const;

interface PartnerTopicCardItem {
  id: "commercials" | "training" | "partner-support" | "marketing-tools";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  badge: string;
  image: string;
  alt: string;
}

const partnerTopicCards: readonly PartnerTopicCardItem[] = [
  {
    id: "commercials",
    eyebrow: "COMMERCIALS",
    eyebrowClass: "text-[#e1187d]",
    title: "Commercial terms",
    description:
      "Margins and commission are set out only in an approved agreement.",
    badge: "CONFIRMED IN AGREEMENT",
    image: "/Images/become/2.png",
    alt: "Presenter speaking in front of a seated group in a bright brick-walled meeting room",
  },
  {
    id: "training",
    eyebrow: "ENABLEMENT",
    eyebrowClass: "text-[#7c3aed]",
    title: "Training",
    description: "Product and sales training — scope confirmed with you.",
    badge: "CONFIRMED IN AGREEMENT",
    image: "/Images/become/3.png",
    alt: "Speaker presenting to attendees at a training session in a sunlit room",
  },
  {
    id: "partner-support",
    eyebrow: "HELP",
    eyebrowClass: "text-[#2563eb]",
    title: "Partner support",
    description: "Support channels and hours are confirmed before launch.",
    badge: "CONFIRMED IN AGREEMENT",
    image: "/Images/become/4.png",
    alt: "Black-and-white view of colleagues reviewing laptops together at a table",
  },
  {
    id: "marketing-tools",
    eyebrow: "GROWTH",
    eyebrowClass: "text-[#059669]",
    title: "Marketing tools",
    description: "Available materials are shared once you’re approved.",
    badge: "CONFIRMED IN AGREEMENT",
    image: "/Images/become/5.png",
    alt: "Open laptop displaying analytics charts on a desk in an office setting",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 02: Before You Apply - Who can apply & what we ask                 */
/* -------------------------------------------------------------------------- */

const beforeYouApplyContent = {
  id: "who-can-apply-and-what-we-ask",
  step: "02",
  eyebrow: "BEFORE YOU APPLY",
  headingPrefix: "Who can apply ",
  headingAccent: "& what we ask",
  eligibility: {
    title: "Eligibility",
    description:
      "Applications are open to registered businesses and sole traders. Which countries and business types are accepted is confirmed during review — if we can’t confirm yours online, we’ll help you directly.",
    checklist: [
      "A real, contactable business",
      "Someone authorised to apply for it",
      "At least one service you’re interested in",
    ],
  },
  collection: {
    title: "What we collect & why",
    description: "Only what we need to review your application.",
    boxes: [
      { id: "company", label: "Company", sublabel: "Name, type, website" },
      { id: "contact", label: "Contact", sublabel: "Name, email, phone" },
      { id: "address", label: "Address", sublabel: "Where you’re based" },
      { id: "interests", label: "Interests", sublabel: "Services and offer" },
    ],
    footerNote: "Partner news by email is a separate, optional choice.",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Section 03: How It Works - From application to partner access               */
/* -------------------------------------------------------------------------- */

const howItWorksContent = {
  id: "from-application-to-partner-access",
  step: "03",
  eyebrow: "HOW IT WORKS",
  headingPrefix: "From application ",
  headingAccent: "to partner access",
  description:
    "Each stage is separate — sending an application doesn’t skip any of them.",
  bgImage: "/Images/become/6.jpg",
  bgAlt:
    "City skyline and buildings under a deep violet and magenta dusk atmosphere",
} as const;

interface ApplicationStageItem {
  id: "apply" | "reference" | "review" | "questions" | "decision" | "access";
  title: string;
  description: string;
  icon: LucideIcon;
  cardClass: string;
}

const applicationStages: readonly ApplicationStageItem[] = [
  {
    id: "apply",
    title: "Apply",
    description: "Four short steps, no sign-in.",
    icon: FileText,
    cardClass: "bg-[#e1187d] text-white ring-4 ring-white/15",
  },
  {
    id: "reference",
    title: "Reference",
    description: "Given only once we’ve received it.",
    icon: Check,
    cardClass: "bg-[#7c3aed] text-white ring-4 ring-white/15",
  },
  {
    id: "review",
    title: "Review",
    description: "We verify your details.",
    icon: Search,
    cardClass: "bg-[#2563eb] text-white ring-4 ring-white/15",
  },
  {
    id: "questions",
    title: "Questions",
    description: "We may ask for more information.",
    icon: MessageSquare,
    cardClass: "bg-[#9d1777] text-white ring-4 ring-white/15",
  },
  {
    id: "decision",
    title: "Decision",
    description: "We let you know the outcome.",
    icon: Flag,
    cardClass: "bg-[#f59e0b] text-white ring-4 ring-white/15",
  },
  {
    id: "access",
    title: "Access",
    description: "Approved partners are invited to sign in.",
    icon: Lock,
    cardClass: "bg-[#67e8f9] text-[#0c1438] ring-4 ring-white/15",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 04: Application - Apply to become a partner                        */
/* -------------------------------------------------------------------------- */

type ApplicationStepNumber = 1 | 2 | 3 | 4;

const applicationContent = {
  id: "apply-to-become-a-partner",
  step: "04",
  eyebrow: "APPLICATION",
  headingPrefix: "Apply to become ",
  headingAccent: "a partner",
  description:
    "Fields marked * are required. You can go back and edit any step before sending.",
  progressEyebrow: "YOUR PROGRESS",
  progressTitle: "4 steps",
  helpPrefix: "Need help or another format? ",
  helpLinkLabel: "Contact us",
  helpLinkHref: "/partners/channel-support",
} as const;

interface WizardStepMeta {
  step: ApplicationStepNumber;
  label: string;
  heading: string;
}

const wizardSteps: readonly WizardStepMeta[] = [
  {
    step: 1,
    label: "Company & contact",
    heading: "Company and contact details",
  },
  {
    step: 2,
    label: "Address & services",
    heading: "Address and service interests",
  },
  {
    step: 3,
    label: "Declarations",
    heading: "Authorisation and declarations",
  },
  {
    step: 4,
    label: "Review & submit",
    heading: "Review your application details",
  },
] as const;

const companyTypeOptions = [
  "Limited company (Ltd)",
  "Sole trader",
  "Partnership / LLP",
  "Other registered business",
] as const;

const serviceInterestOptions = [
  "Mobile & SIM / eSIM",
  "Broadband & Full Fibre",
  "Voice & Numbering",
  "Connected & IoT",
] as const;

/* -------------------------------------------------------------------------- */
/* Section 05: After You Apply - What you'll see next                         */
/* -------------------------------------------------------------------------- */

const whatNextContent = {
  id: "what-you-will-see-next",
  step: "05",
  eyebrow: "AFTER YOU APPLY",
  headingPrefix: "What you’ll ",
  headingAccent: "see next",
} as const;

interface NextStateCardItem {
  id:
    | "application-received"
    | "still-sending"
    | "something-to-fix"
    | "eligibility-unknown";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBoxClass: string;
}

const nextStateCards: readonly NextStateCardItem[] = [
  {
    id: "application-received",
    title: "Application received",
    description: "Shown only with a reference from us. It isn’t approval.",
    icon: Check,
    iconBoxClass: "bg-[#e8effd] text-[#2563eb]",
  },
  {
    id: "still-sending",
    title: "Still sending",
    description:
      "If it’s unclear whether it sent, we’ll help you check — not resend blindly.",
    icon: Clock,
    iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
  },
  {
    id: "something-to-fix",
    title: "Something to fix",
    description: "Clear messages that link to the field to change.",
    icon: AlertTriangle,
    iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
  },
  {
    id: "eligibility-unknown",
    title: "Eligibility unknown",
    description: "We’ll talk to you directly rather than turn you away.",
    icon: HelpCircle,
    iconBoxClass: "bg-[#fce7f3] text-[#db2777]",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 06: Become a Partner FAQs                                          */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "become-a-partner-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "Become a Partner ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "sending-application-make-partner"
    | "need-account-to-apply"
    | "how-much-can-i-earn"
    | "partner-support-available-24-7"
    | "choosing-service-right-to-sell"
    | "what-happens-to-my-details";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "sending-application-make-partner",
    question: "Does sending an application make me a partner?",
    answer:
      "No. Applying starts a review—it isn’t partner approval or a signed agreement. Any commercial terms or partnership agreements are handled separately after review.",
  },
  {
    id: "need-account-to-apply",
    question: "Do I need an account to apply?",
    answer:
      "No. You don’t need a partner sign-in to submit an application. Approved partners are invited to set up sign-in once their application is reviewed and approved.",
  },
  {
    id: "how-much-can-i-earn",
    question: "How much can I earn?",
    answer:
      "Margins and commission aren’t promised or published as generic figures on this page—they are confirmed during review and set out only in an approved agreement.",
  },
  {
    id: "partner-support-available-24-7",
    question: "Is partner support available 24/7?",
    answer:
      "Support channels, scope, and hours are confirmed with approved partners before launch rather than assumed here.",
  },
  {
    id: "choosing-service-right-to-sell",
    question: "Does choosing a service give me the right to sell it?",
    answer:
      "No. Selecting services in your application indicates what you’re interested in—which services and terms apply is confirmed during review and set out in any approved agreement.",
  },
  {
    id: "what-happens-to-my-details",
    question: "What happens to my details?",
    answer:
      "We collect company, contact, address, and service interest details only to review your application and communicate with you—partner news by email is a separate, optional choice.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 07: Related - Partner pages                                        */
/* -------------------------------------------------------------------------- */

const relatedContent = {
  id: "related-partner-pages-become",
  step: "07",
  eyebrow: "RELATED",
  headingPrefix: "Partner ",
  headingAccent: "pages",
} as const;

interface RelatedCardItem {
  id: "channel-support" | "partner-login" | "business-solutions";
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
    id: "channel-support",
    eyebrow: "PARTNERS",
    title: "Channel Support",
    description: "Help for approved partners.",
    image: "/Images/become/7.png",
    alt: "Black-and-white view of colleagues reviewing laptops together at a table",
    cta: {
      label: "Get support",
      href: "/partners/channel-support",
    },
  },
  {
    id: "partner-login",
    eyebrow: "PARTNERS",
    title: "Partner Login",
    description: "Secure sign-in for approved partners.",
    image: "/Images/become/8.png",
    alt: "Hands holding a payment card while typing on a silver laptop keyboard",
    cta: {
      label: "Partner sign-in",
      href: "/partners/sign-in",
    },
  },
  {
    id: "business-solutions",
    eyebrow: "BUSINESS",
    title: "Business Solutions",
    description: "What Zoiko offers businesses.",
    image: "/Images/become/9.png",
    alt: "Contemporary meeting room with table, chairs, glass partitions, and natural daylight",
    cta: {
      label: "Explore",
      href: "/business",
    },
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Bottom CTA Banner: Ready to partner with us?                               */
/* -------------------------------------------------------------------------- */

const bottomCtaContent = {
  id: "ready-to-partner-with-us",
  headingPrefix: "Ready to ",
  headingAccent: "partner with us?",
  description: "Start your application — it takes four short steps.",
  primary: {
    label: "Start application",
    href: "#apply-to-become-a-partner",
  },
  secondary: {
    label: "Talk to the partner team",
    href: "/partners/channel-support",
  },
} as const;

export default function BecomeAPartnerSections() {
  const [activeStep, setActiveStep] = useState<ApplicationStepNumber>(1);
  const [companyName, setCompanyName] = useState("");
  const [companyType, setCompanyType] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [contactName, setContactName] = useState("");
  const [position, setPosition] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [cityPostcode, setCityPostcode] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [isAuthorised, setIsAuthorised] = useState(false);
  const [optInNews, setOptInNews] = useState(false);
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const currentWizardMeta =
    wizardSteps.find((s) => s.step === activeStep) ?? wizardSteps[0];

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );
  };

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleStepContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setFormNotice(null);
    if (activeStep < 4) {
      setActiveStep((prev) => (prev + 1) as ApplicationStepNumber);
    } else {
      setFormNotice(
        "Application preview complete — online submission is not live yet. Contact the partner team to review availability.",
      );
    }
  };

  return (
    <div className="w-full">
      {/* 1. Section 01: Partnering with Zoiko (White background) */}
      <section
        id={partneringContent.id}
        className="w-full bg-white px-4 pb-12 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Top info notice bar */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#dce6fb] bg-[#f1f5fe] px-4 py-3.5 sm:items-center sm:px-5">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.2] text-[#2563eb] sm:mt-0"
              aria-hidden="true"
            />
            <p className="text-[11px] font-medium leading-[1.55] text-[#1e3a8a]">
              {partneringContent.notice}
            </p>
          </div>

          {/* Centered section header */}
          <div className="mt-10 text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {partneringContent.step}
              </span>
              <span className="text-[#9d175d]">
                {partneringContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {partneringContent.headingPrefix}
              <span className="text-[#b81d78]">
                {partneringContent.headingAccent}
              </span>
            </h2>

            <p className="mx-auto mt-1.5 max-w-[540px] text-[12px] leading-[1.55] text-[#4b5563]">
              {partneringContent.description}
            </p>
          </div>

          {/* 4-column topic cards */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnerTopicCards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-[22px] border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
              >
                <div className="relative h-[118px] w-full overflow-hidden bg-[#1e293b]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p
                      className={`text-[7.5px] font-extrabold uppercase tracking-[0.16em] ${card.eyebrowClass}`}
                    >
                      {card.eyebrow}
                    </p>

                    <h3 className="mt-1.5 text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-[10px] leading-[1.5] text-[#4b5563]">
                      {card.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex w-fit items-center rounded-full bg-[#eef2fd] px-2.5 py-1 text-[7px] font-extrabold uppercase tracking-[0.13em] text-[#2563eb]">
                    {card.badge}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Section 02: Who can apply & what we ask (Soft lilac #f8f3fc background) */}
      <section
        id={beforeYouApplyContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {beforeYouApplyContent.step}
              </span>
              <span className="text-[#9d175d]">
                {beforeYouApplyContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {beforeYouApplyContent.headingPrefix}
              <span className="text-[#b81d78]">
                {beforeYouApplyContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Left card: Eligibility */}
            <article className="flex flex-col rounded-[24px] border border-[#ece4f5] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-8">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2f6df6] text-white shadow-xs">
                <Flag className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              </span>

              <h3 className="mt-4 text-[17px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                {beforeYouApplyContent.eligibility.title}
              </h3>

              <p className="mt-2 text-[11px] leading-[1.55] text-[#4b5563]">
                {beforeYouApplyContent.eligibility.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {beforeYouApplyContent.eligibility.checklist.map((item) => (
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
            </article>

            {/* Right card: What we collect & why */}
            <article className="flex flex-col justify-between rounded-[24px] border border-[#ece4f5] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-8">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e1187d] text-white shadow-xs">
                  <Lock className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                </span>

                <h3 className="mt-4 text-[17px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {beforeYouApplyContent.collection.title}
                </h3>

                <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                  {beforeYouApplyContent.collection.description}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {beforeYouApplyContent.collection.boxes.map((box) => (
                    <div
                      key={box.id}
                      className="rounded-xl bg-[#f4f5fa] px-3.5 py-2.5"
                    >
                      <p className="text-[10.5px] font-extrabold text-[#0c1438]">
                        {box.label}
                      </p>
                      <p className="mt-0.5 text-[9px] text-[#64748b]">
                        {box.sublabel}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-[9.5px] text-[#64748b]">
                {beforeYouApplyContent.collection.footerNote}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Section 03: From application to partner access (Dark skyline banner) */}
      <section
        id={howItWorksContent.id}
        className="relative w-full overflow-hidden bg-[#19112e] px-4 py-16 text-white sm:px-8 lg:px-12"
      >
        <div className="absolute inset-0">
          <Image
            src={howItWorksContent.bgImage}
            alt={howItWorksContent.bgAlt}
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1033]/85 via-[#2a1548]/72 to-[#591548]/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#130c26]/70 via-transparent to-[#120b24]/80" />
        </div>

        <div className="relative mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {howItWorksContent.step}
              </span>
              <span className="text-[#e8b4d0]">
                {howItWorksContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[40px] lg:leading-[1.14]">
              {howItWorksContent.headingPrefix}
              <span className="text-[#f472b6]">
                {howItWorksContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2 text-[12px] leading-[1.55] text-white/80">
              {howItWorksContent.description}
            </p>
          </div>

          {/* 6-step horizontal flow */}
          <div className="relative mt-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-[8%] left-[8%] hidden h-[2px] bg-gradient-to-r from-[#e1187d] via-[#3b82f6] to-[#67e8f9] opacity-85 lg:block"
            />

            <div className="relative z-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
              {applicationStages.map((stage) => {
                const Icon = stage.icon;

                return (
                  <div
                    key={stage.id}
                    className="flex flex-col items-center text-center"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-md ${stage.cardClass}`}
                    >
                      <Icon
                        className="h-4 w-4 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="mt-3.5 text-[12.5px] font-extrabold leading-snug tracking-[-0.01em] text-white">
                      {stage.title}
                    </h3>

                    <p className="mt-1 max-w-[145px] text-[9.5px] leading-[1.45] text-white/75">
                      {stage.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section 04: Apply to become a partner (White background) */}
      <section
        id={applicationContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {applicationContent.step}
              </span>
              <span className="text-[#9d175d]">
                {applicationContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {applicationContent.headingPrefix}
              <span className="text-[#b81d78]">
                {applicationContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {applicationContent.description}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left dark progress sidebar */}
            <aside className="rounded-[24px] bg-[#070624] p-5 text-white shadow-[0_14px_34px_rgba(7,6,36,0.22)] sm:p-6 lg:col-span-3">
              <p className="text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-[#93c5fd]">
                {applicationContent.progressEyebrow}
              </p>

              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.015em] text-white">
                {applicationContent.progressTitle}
              </h3>

              <ol className="mt-4 space-y-2">
                {wizardSteps.map((item) => {
                  const isCurrent = activeStep === item.step;

                  return (
                    <li key={item.step}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveStep(item.step);
                          setFormNotice(null);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition ${
                          isCurrent
                            ? "bg-white/12 text-white"
                            : "text-white/60 hover:bg-white/[0.06] hover:text-white/85"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9.5px] font-extrabold ${
                            isCurrent
                              ? "bg-[#e1187d] text-white"
                              : "bg-white/10 text-white/70"
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="truncate text-[10.5px] font-bold">
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <p className="mt-7 text-[9.5px] leading-[1.5] text-white/60">
                {applicationContent.helpPrefix}
                <Link
                  href={applicationContent.helpLinkHref}
                  className="font-semibold text-[#93c5fd] underline hover:text-white"
                >
                  {applicationContent.helpLinkLabel}
                </Link>
              </p>
            </aside>

            {/* Right multi-step form card */}
            <div className="rounded-[26px] border border-[#eceef6] bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.04)] sm:p-8 lg:col-span-9">
              <p className="text-[8.5px] font-extrabold text-[#b81d78]">
                Step {activeStep} of 4
              </p>

              <h3 className="mt-1 text-[19px] font-extrabold tracking-[-0.02em] text-[#0c1438]">
                {currentWizardMeta.heading}
              </h3>

              <form onSubmit={handleStepContinue} className="mt-5 space-y-4">
                {activeStep === 1 && (
                  <>
                    <div>
                      <label
                        htmlFor="partner-company-name"
                        className="block text-[10.5px] font-bold text-[#0c1438]"
                      >
                        Company name <span className="text-[#e1187d]">*</span>
                      </label>
                      <input
                        id="partner-company-name"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="partner-company-type"
                          className="block text-[10.5px] font-bold text-[#0c1438]"
                        >
                          Company type <span className="text-[#e1187d]">*</span>
                        </label>
                        <select
                          id="partner-company-type"
                          value={companyType}
                          onChange={(e) => setCompanyType(e.target.value)}
                          className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                        >
                          <option value="">Choose...</option>
                          {companyTypeOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="partner-company-website"
                          className="block text-[10.5px] font-bold text-[#0c1438]"
                        >
                          Company website{" "}
                          <span className="font-normal text-[#94a3b8]">
                            (optional)
                          </span>
                        </label>
                        <input
                          id="partner-company-website"
                          type="text"
                          value={companyWebsite}
                          onChange={(e) => setCompanyWebsite(e.target.value)}
                          className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                        />
                        <p className="mt-1 text-[8.5px] text-[#94a3b8]">
                          Starting with https://
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="partner-contact-name"
                          className="block text-[10.5px] font-bold text-[#0c1438]"
                        >
                          Contact name <span className="text-[#e1187d]">*</span>
                        </label>
                        <input
                          id="partner-contact-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="partner-position"
                          className="block text-[10.5px] font-bold text-[#0c1438]"
                        >
                          Position{" "}
                          <span className="font-normal text-[#94a3b8]">
                            (optional)
                          </span>
                        </label>
                        <input
                          id="partner-position"
                          type="text"
                          value={position}
                          onChange={(e) => setPosition(e.target.value)}
                          className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="partner-work-email"
                          className="block text-[10.5px] font-bold text-[#0c1438]"
                        >
                          Work email <span className="text-[#e1187d]">*</span>
                        </label>
                        <input
                          id="partner-work-email"
                          type="email"
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="partner-phone"
                          className="block text-[10.5px] font-bold text-[#0c1438]"
                        >
                          Phone <span className="text-[#e1187d]">*</span>
                        </label>
                        <input
                          id="partner-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                        />
                      </div>
                    </div>
                  </>
                )}

                {activeStep === 2 && (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="partner-address-line"
                          className="block text-[10.5px] font-bold text-[#0c1438]"
                        >
                          Business address{" "}
                          <span className="text-[#e1187d]">*</span>
                        </label>
                        <input
                          id="partner-address-line"
                          type="text"
                          value={addressLine}
                          onChange={(e) => setAddressLine(e.target.value)}
                          placeholder="Street address"
                          className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="partner-city-postcode"
                          className="block text-[10.5px] font-bold text-[#0c1438]"
                        >
                          City & postcode{" "}
                          <span className="text-[#e1187d]">*</span>
                        </label>
                        <input
                          id="partner-city-postcode"
                          type="text"
                          value={cityPostcode}
                          onChange={(e) => setCityPostcode(e.target.value)}
                          placeholder="Town/city and postcode"
                          className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="text-[10.5px] font-bold text-[#0c1438]">
                        Services of interest{" "}
                        <span className="text-[#e1187d]">*</span>
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {serviceInterestOptions.map((service) => {
                          const checked = selectedServices.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-[11px] font-semibold transition ${
                                checked
                                  ? "border-[#e1187d] bg-[#fdf2f8] text-[#9d175d]"
                                  : "border-[#e2e6f0] bg-white text-[#334155] hover:border-[#cbd5e1]"
                              }`}
                            >
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                  checked
                                    ? "border-[#e1187d] bg-[#e1187d] text-white"
                                    : "border-[#cbd5e1] bg-white"
                                }`}
                              >
                                {checked && (
                                  <Check
                                    className="h-2.5 w-2.5 stroke-[3]"
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                              <span>{service}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {activeStep === 3 && (
                  <div className="space-y-3.5">
                    <button
                      type="button"
                      onClick={() => setIsAuthorised((prev) => !prev)}
                      className="flex w-full items-start gap-3 rounded-xl border border-[#e2e6f0] bg-[#fafbfe] p-3.5 text-left"
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          isAuthorised
                            ? "border-[#e1187d] bg-[#e1187d] text-white"
                            : "border-[#cbd5e1] bg-white"
                        }`}
                      >
                        {isAuthorised && (
                          <Check
                            className="h-2.5 w-2.5 stroke-[3]"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="text-[11px] font-medium leading-[1.5] text-[#334155]">
                        I confirm I am authorised to apply on behalf of this
                        business and that applying starts a review rather than
                        creating an agreement.{" "}
                        <span className="text-[#e1187d]">*</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOptInNews((prev) => !prev)}
                      className="flex w-full items-start gap-3 rounded-xl border border-[#e2e6f0] bg-[#fafbfe] p-3.5 text-left"
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          optInNews
                            ? "border-[#e1187d] bg-[#e1187d] text-white"
                            : "border-[#cbd5e1] bg-white"
                        }`}
                      >
                        {optInNews && (
                          <Check
                            className="h-2.5 w-2.5 stroke-[3]"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="text-[11px] font-medium leading-[1.5] text-[#334155]">
                        Send me optional partner news by email (separate
                        choice).
                      </span>
                    </button>
                  </div>
                )}

                {activeStep === 4 && (
                  <div className="space-y-3 rounded-2xl border border-[#eceef6] bg-[#fafbfe] p-4 text-[11px] text-[#334155]">
                    <p>
                      <span className="font-bold text-[#0c1438]">Company:</span>{" "}
                      {companyName || "—"} ({companyType || "Type not chosen"})
                    </p>
                    <p>
                      <span className="font-bold text-[#0c1438]">Contact:</span>{" "}
                      {contactName || "—"} · {workEmail || "—"} · {phone || "—"}
                    </p>
                    <p>
                      <span className="font-bold text-[#0c1438]">
                        Services:
                      </span>{" "}
                      {selectedServices.length > 0
                        ? selectedServices.join(", ")
                        : "None selected"}
                    </p>
                  </div>
                )}

                {formNotice && (
                  <div className="rounded-xl border border-[#f8d7e8] bg-[#fdf2f8] px-3.5 py-2.5 text-[10.5px] font-medium text-[#831843]">
                    {formNotice}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {activeStep > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStep(
                          (prev) => (prev - 1) as ApplicationStepNumber,
                        );
                        setFormNotice(null);
                      }}
                      className="inline-flex h-10 items-center justify-center rounded-xl border border-[#d5dbea] bg-white px-4 text-[11px] font-bold text-[#0c1438] transition hover:bg-[#f8f9fc]"
                    >
                      Back
                    </button>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[11.5px] font-bold text-white shadow-[0_8px_20px_rgba(226,24,125,0.35)] transition hover:brightness-110"
                  >
                    <span>
                      {activeStep < 4 ? "Continue" : "Review details"}
                    </span>
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Section 05: What you'll see next (Soft lilac #f8f3fc background) */}
      <section
        id={whatNextContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {whatNextContent.step}
              </span>
              <span className="text-[#9d175d]">{whatNextContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {whatNextContent.headingPrefix}
              <span className="text-[#b81d78]">
                {whatNextContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {nextStateCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.id}
                  className="flex flex-col items-center rounded-[22px] border border-[#ece4f5] bg-white px-5 py-6 text-center shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${card.iconBoxClass}`}
                  >
                    <Icon className="h-4 w-4 stroke-[2.1]" aria-hidden="true" />
                  </span>

                  <h3 className="mt-3.5 text-[13.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[10px] leading-[1.5] text-[#64748b]">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Section 06: Become a Partner FAQs (White background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">{faqsContent.step}</span>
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
      </section>

      {/* 7. Section 07: Related - Partner pages (Soft lilac #f8f3fc background) */}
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

      {/* 8. Bottom CTA Banner: Ready to partner with us? */}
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
