"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronRight,
  CreditCard,
  FileText,
  Heart,
  Info,
  MessageSquare,
  Phone,
  Plus,
  Search,
  Users,
  Wifi,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 01: Find The Right Help - What do you need help with?              */
/* -------------------------------------------------------------------------- */

const findHelpContent = {
  id: "what-do-you-need-help-with",
  step: "01",
  eyebrow: "FIND THE RIGHT HELP",
  headingPrefix: "What do you ",
  headingAccent: "need help with?",
  description: "Choose a topic — we’ll point you to the quickest route.",
  emergencyPrefix: "Emergency?",
  emergencyBody:
    " We’re not an emergency service. If someone is in danger, call 999.",
} as const;

interface HelpTopicItem {
  id:
    | "quick-answers"
    | "my-bill"
    | "my-account"
    | "service-problem"
    | "technical-help"
    | "a-complaint"
    | "accessibility"
    | "something-else";
  label: string;
  routeTitle: string;
  routeDescription: string;
  ctaLabel: string;
  ctaHref: string;
  icon: LucideIcon;
  iconBoxClass: string;
}

const helpTopics: readonly HelpTopicItem[] = [
  {
    id: "quick-answers",
    label: "Quick answers",
    routeTitle: "Browse Help Centre",
    routeDescription:
      "Find clear answers to common questions before sending an enquiry.",
    ctaLabel: "Open Help Centre",
    ctaHref: "/help",
    icon: Search,
    iconBoxClass: "bg-[#e8effd] text-[#2563eb]",
  },
  {
    id: "my-bill",
    label: "My bill",
    routeTitle: "Billing & payments help",
    routeDescription:
      "Understand charges, payment methods, and account billing details.",
    ctaLabel: "Billing help",
    ctaHref: "/support/billing",
    icon: CreditCard,
    iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
  },
  {
    id: "my-account",
    label: "My account",
    routeTitle: "Account & profile help",
    routeDescription:
      "Manage account settings, details, and sign-in information.",
    ctaLabel: "Send an enquiry",
    ctaHref: "#tell-us-what-you-need",
    icon: Users,
    iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
  },
  {
    id: "service-problem",
    label: "Service problem",
    routeTitle: "Check status & report an issue",
    routeDescription:
      "Check published status notices or send us an enquiry with what’s happening.",
    ctaLabel: "Check service status",
    ctaHref: "/support/service-status",
    icon: Wifi,
    iconBoxClass: "bg-[#fce7f3] text-[#db2777]",
  },
  {
    id: "technical-help",
    label: "Technical help",
    routeTitle: "Step-by-step troubleshooting",
    routeDescription:
      "Work through guided checks for your connection, device, or service.",
    ctaLabel: "Troubleshoot",
    ctaHref: "/support/troubleshoot",
    icon: Wrench,
    iconBoxClass: "bg-[#e8effd] text-[#2f6df6]",
  },
  {
    id: "a-complaint",
    label: "A complaint",
    routeTitle: "Formal complaints route",
    routeDescription:
      "Follow our dedicated, separate complaints process with no sign-in needed.",
    ctaLabel: "How to complain",
    ctaHref: "#making-a-complaint",
    icon: FileText,
    iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
  },
  {
    id: "accessibility",
    label: "Accessibility",
    routeTitle: "Accessible support options",
    routeDescription:
      "Use the web form or ask for replies in large print, Braille, or another format.",
    ctaLabel: "Accessibility options",
    ctaHref: "#contact-in-a-way-that-works",
    icon: Accessibility,
    iconBoxClass: "bg-[#e8effd] text-[#2563eb]",
  },
  {
    id: "something-else",
    label: "Something else",
    routeTitle: "Choose a topic",
    routeDescription: "Pick what fits best on the left.",
    ctaLabel: "Send an enquiry",
    ctaHref: "#tell-us-what-you-need",
    icon: MessageSquare,
    iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 02: Ways To Contact Us - Choose how to get in touch                */
/* -------------------------------------------------------------------------- */

const waysToContactContent = {
  id: "choose-how-to-get-in-touch",
  step: "02",
  eyebrow: "WAYS TO CONTACT US",
  headingPrefix: "Choose ",
  headingAccent: "how to get in touch",
  description:
    "We only show contact details and hours once they’re confirmed — so some are still being checked.",
  footerNotice:
    "We don’t promise 24/7 support or a set response time on this page. When hours are confirmed, they’ll appear here in UK time.",
} as const;

interface ContactChannelItem {
  id: "web-enquiry" | "phone" | "email" | "live-chat" | "text-relay";
  title: string;
  description: string;
  statusBadge: string;
  statusTone: "available" | "pending";
  icon: LucideIcon;
  iconBoxClass: string;
}

const contactChannels: readonly ContactChannelItem[] = [
  {
    id: "web-enquiry",
    title: "Web enquiry",
    description: "Send us a message any time using the form below.",
    statusBadge: "AVAILABLE",
    statusTone: "available",
    icon: FileText,
    iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
  },
  {
    id: "phone",
    title: "Phone",
    description: "Number, hours and call costs shown once confirmed.",
    statusBadge: "BEING CONFIRMED",
    statusTone: "pending",
    icon: Phone,
    iconBoxClass: "bg-[#e8effd] text-[#2563eb]",
  },
  {
    id: "email",
    title: "Email",
    description: "Shown once a tested address is in place.",
    statusBadge: "BEING CONFIRMED",
    statusTone: "pending",
    icon: MessageSquare,
    iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
  },
  {
    id: "live-chat",
    title: "Live chat",
    description: "Only shown when it’s staffed.",
    statusBadge: "BEING CONFIRMED",
    statusTone: "pending",
    icon: MessageSquare,
    iconBoxClass: "bg-[#fce7f3] text-[#db2777]",
  },
  {
    id: "text-relay",
    title: "Text relay",
    description: "Accessible alternative, once published.",
    statusBadge: "BEING CONFIRMED",
    statusTone: "pending",
    icon: Accessibility,
    iconBoxClass: "bg-[#eef0f7] text-[#475569]",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 03: Send An Enquiry - Tell us what you need                        */
/* -------------------------------------------------------------------------- */

const enquirySectionContent = {
  id: "tell-us-what-you-need",
  step: "03",
  eyebrow: "SEND AN ENQUIRY",
  headingPrefix: "Tell us ",
  headingAccent: "what you need",
  description:
    "Fields marked * are required. Keep it brief — we’ll ask for anything else securely.",
  topics: [
    "My bill",
    "My account",
    "Service problem",
    "Technical help",
    "A complaint",
    "Accessibility",
    "Something else",
  ],
  replyMethods: ["Email", "Phone", "Accessible format"],
  sideCards: [
    {
      id: "before-you-send",
      title: "Before you send",
      description: "Check the Help Centre — many answers are there already.",
      linkLabel: "Help Centre",
      linkHref: "/help",
    },
    {
      id: "need-another-format",
      title: "Need another format?",
      description:
        "You don’t need to use the phone. Ask for a reply in the format that suits you.",
      linkLabel: null,
      linkHref: null,
    },
    {
      id: "is-it-a-complaint",
      title: "Is it a complaint?",
      description: "Use the complaints route below so it’s recorded properly.",
      linkLabel: "How to complain",
      linkHref: "#making-a-complaint",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 04: Formal Complaints & Accessibility                              */
/* -------------------------------------------------------------------------- */

const complaintsContent = {
  id: "making-a-complaint",
  step: "04",
  eyebrow: "FORMAL COMPLAINTS",
  headingPrefix: "Making a ",
  headingAccent: "complaint",
  description:
    "A clear, separate route — open to everyone, with no sign-in needed.",
  bgImage: "/Images/cont/2.jpg",
  bgAlt:
    "City skyline and buildings under a deep violet and magenta dusk atmosphere",
  steps: [
    {
      id: "tell-us",
      title: "Tell us",
      description: "Explain what went wrong and what you’d like us to do.",
      badgeClass: "bg-[#e1187d]",
    },
    {
      id: "get-a-reference",
      title: "Get a reference",
      description: "We’ll acknowledge your complaint once it’s recorded.",
      badgeClass: "bg-[#7c3aed]",
    },
    {
      id: "we-investigate",
      title: "We investigate",
      description: "We’ll look into it and keep you updated.",
      badgeClass: "bg-[#2563eb]",
    },
    {
      id: "independent-help",
      title: "Independent help",
      description:
        "If it’s not resolved, you may be able to use an independent ADR scheme.",
      badgeClass: "bg-[#9d1777]",
    },
  ],
  codeNotice:
    "Our complaints code and ADR scheme details will be linked here once published. You can also complain without using the web.",
} as const;

const accessibilitySplitContent = {
  id: "contact-in-a-way-that-works",
  badge: "ACCESSIBILITY",
  heading: "Contact us in a way that works for you",
  image: "/Images/cont/3.png",
  alt: "People discussing support details across a table with a laptop and notebook",
  checklist: [
    "Use the web form — no phone call needed",
    "Ask for replies in large print, Braille or another format",
    "Text relay details shown once confirmed",
    "No need to share medical details to get support",
  ],
  ctaLabel: "Request extra support",
  ctaHref: "#tell-us-what-you-need",
} as const;

const urgentTopicCards = [
  {
    id: "service-problems-and-outages",
    title: "Service problems & outages",
    description:
      "If your service has stopped working, check for known problems and send us an enquiry with what’s happening. We can’t promise repair times on this page.",
    ctaLabel: "Report a problem",
    ctaHref: "/support/service-status",
    icon: Wifi,
    iconBgClass: "bg-[#e1187d] text-white",
  },
  {
    id: "telecare-or-alarm-users",
    title: "Telecare or alarm users",
    description:
      "If you rely on your line for a telecare alarm or emergency calls, tell us straight away so it’s looked at by a person. In an emergency, call 999.",
    ctaLabel: null,
    ctaHref: null,
    icon: Heart,
    iconBgClass: "bg-[#7c3aed] text-white",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 05: Our Offices - Where we are                                     */
/* -------------------------------------------------------------------------- */

const officesContent = {
  id: "where-we-are",
  step: "05",
  eyebrow: "OUR OFFICES",
  headingPrefix: "Where ",
  headingAccent: "we are",
  description:
    "Office details are for post and visits — please contact support online first.",
  cards: [
    {
      id: "london",
      title: "London",
      description:
        "Address, phone and visiting arrangements shown once confirmed.",
      badge: "DETAILS BEING CONFIRMED",
      image: "/Images/cont/4.png",
      alt: "Aerial view of the Thames winding through London with bridges and city buildings",
    },
    {
      id: "cardiff",
      title: "Cardiff",
      description: "Address and phone shown once confirmed.",
      badge: "DETAILS BEING CONFIRMED",
      image: "/Images/cont/5.png",
      alt: "Clear blue sky backdrop representing the Cardiff office location",
    },
    {
      id: "glasgow",
      title: "Glasgow",
      description: "Address and phone shown once confirmed.",
      badge: "DETAILS BEING CONFIRMED",
      image: "/Images/cont/6.png",
      alt: "Laptop illuminated on a dark desk with warm orange and teal edge glow",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 06: Contact Support FAQs                                           */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "contact-support-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "Contact Support ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "is-support-available-24-7"
    | "how-quickly-will-you-reply"
    | "can-i-contact-without-phoning"
    | "how-do-i-make-a-formal-complaint"
    | "what-should-i-never-include"
    | "is-this-an-emergency-service";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "is-support-available-24-7",
    question: "Is support available 24/7?",
    answer:
      "We don’t promise 24/7 support or a set response time on this page. Contact details and hours are shown once confirmed in UK time.",
  },
  {
    id: "how-quickly-will-you-reply",
    question: "How quickly will you reply?",
    answer:
      "We don’t guarantee a fixed response window on this page. Once hours and channels are confirmed, they’ll be published here in UK time.",
  },
  {
    id: "can-i-contact-without-phoning",
    question: "Can I contact you without phoning?",
    answer:
      "Yes. You can send a message any time using the web enquiry form and request a reply in a format that suits you, without needing to call.",
  },
  {
    id: "how-do-i-make-a-formal-complaint",
    question: "How do I make a formal complaint?",
    answer:
      "Use our separate complaints route—explain what went wrong and what you’d like us to do, receive a reference once recorded, and follow our investigation process.",
  },
  {
    id: "what-should-i-never-include",
    question: "What should I never include in a message?",
    answer:
      "Never include passwords, one-time codes, or card details in your message. Keep your initial message brief and we’ll ask for anything else securely if needed.",
  },
  {
    id: "is-this-an-emergency-service",
    question: "Is this an emergency service?",
    answer:
      "No. We are not an emergency service—if someone is in danger or there is an emergency, call 999 immediately.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 07: Support - More help                                            */
/* -------------------------------------------------------------------------- */

const moreHelpContent = {
  id: "more-help-contact",
  step: "07",
  eyebrow: "SUPPORT",
  headingPrefix: "More ",
  headingAccent: "help",
  cards: [
    {
      id: "help-centre",
      eyebrow: "SUPPORT",
      title: "Help Centre",
      description: "Answers to common questions.",
      image: "/Images/cont/7.png",
      alt: "People discussing support details across a table with a laptop and notebook",
      cta: {
        label: "Visit Help Centre",
        href: "/help",
      },
    },
    {
      id: "billing-and-payments",
      eyebrow: "SUPPORT",
      title: "Billing & Payments",
      description: "Understand your bill and ways to pay.",
      image: "/Images/cont/8.png",
      alt: "Hands holding documents and a calculator over a desk with billing paperwork",
      cta: {
        label: "Billing help",
        href: "/support/billing",
      },
    },
    {
      id: "channel-support",
      eyebrow: "PARTNERS",
      title: "Channel Support",
      description: "Help for approved partners.",
      image: "/Images/cont/9.png",
      alt: "Team collaborating around laptops at a wooden table",
      cta: {
        label: "Partner support",
        href: "/partners/channel-support",
      },
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Bottom CTA Banner: We're here to help                                      */
/* -------------------------------------------------------------------------- */

const bottomCtaContent = {
  id: "we-are-here-to-help",
  headingPrefix: "We’re here ",
  headingAccent: "to help",
  description: "Find the right route, or send us an enquiry.",
  primary: {
    label: "Send an enquiry",
    href: "#tell-us-what-you-need",
  },
  secondary: {
    label: "Help Centre",
    href: "/help",
  },
} as const;

export default function ContactSupportSections() {
  const [selectedTopicId, setSelectedTopicId] =
    useState<HelpTopicItem["id"]>("something-else");
  const [accountType, setAccountType] = useState<"Personal" | "Business">(
    "Personal",
  );
  const [enquiryTopic, setEnquiryTopic] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [replyMethod, setReplyMethod] = useState<string>("Email");
  const [message, setMessage] = useState<string>("");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState<boolean>(false);
  const [enquiryNotice, setEnquiryNotice] = useState<string | null>(null);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const activeTopic =
    helpTopics.find((t) => t.id === selectedTopicId) ?? helpTopics[7];

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedPrivacy) {
      setEnquiryNotice(
        "Please confirm you’ve read the privacy notice before sending your enquiry.",
      );
      return;
    }
    setEnquiryNotice(
      "Enquiry draft prepared — live submission is not connected yet. Avoid entering passwords, one-time codes, or card details.",
    );
  };

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      {/* 1. Section 01: What do you need help with? (Pure white background) */}
      <section
        id={findHelpContent.id}
        className="w-full bg-white px-4 pb-12 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Top emergency warning bar */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#f8d7e8] bg-[#fdf2f8] px-4 py-3.5 sm:items-center sm:px-5">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.2] text-[#b81d78] sm:mt-0"
              aria-hidden="true"
            />
            <p className="text-[11px] leading-[1.55] text-[#831843]">
              <strong className="font-bold">
                {findHelpContent.emergencyPrefix}
              </strong>
              {findHelpContent.emergencyBody}
            </p>
          </div>

          {/* Left-aligned section header */}
          <div className="mt-10">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {findHelpContent.step}
              </span>
              <span className="text-[#9d175d]">{findHelpContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {findHelpContent.headingPrefix}
              <span className="text-[#b81d78]">
                {findHelpContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {findHelpContent.description}
            </p>
          </div>

          {/* Topic selector grid + right dark route card */}
          <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {helpTopics.map((topic) => {
                const Icon = topic.icon;
                const isSelected = topic.id === selectedTopicId;

                return (
                  <button
                    key={topic.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`flex items-center gap-3 rounded-2xl border bg-white px-4 py-3 text-left shadow-[0_4px_14px_rgba(15,23,42,0.025)] transition ${
                      isSelected
                        ? "border-[#e1187d] ring-1 ring-[#e1187d]/25"
                        : "border-[#eceef6] hover:border-[#d5dbea]"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${topic.iconBoxClass}`}
                    >
                      <Icon
                        className="h-3.5 w-3.5 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>

                    <span className="text-[11.5px] font-extrabold text-[#0c1438]">
                      {topic.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right dark route card */}
            <div className="rounded-[24px] bg-[#040324] p-6 text-white shadow-[0_14px_34px_rgba(4,3,36,0.22)] sm:p-8 lg:col-span-5">
              <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#93c5fd]">
                BEST ROUTE
              </p>

              <h3 className="mt-2 text-[22px] font-extrabold leading-snug tracking-[-0.02em] text-white">
                {activeTopic.routeTitle}
              </h3>

              <p className="mt-1.5 text-[11px] leading-[1.55] text-white/70">
                {activeTopic.routeDescription}
              </p>

              <div className="mt-6">
                <Link
                  href={activeTopic.ctaHref}
                  className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12px] font-bold text-white shadow-[0_8px_22px_rgba(226,24,125,0.4)] transition hover:brightness-110"
                >
                  <span>{activeTopic.ctaLabel}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section 02: Choose how to get in touch (Soft ice-lavender #f8f9fe background) */}
      <section
        id={waysToContactContent.id}
        className="w-full bg-[#f8f9fe] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[640px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {waysToContactContent.step}
              </span>
              <span className="text-[#9d175d]">
                {waysToContactContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {waysToContactContent.headingPrefix}
              <span className="text-[#b81d78]">
                {waysToContactContent.headingAccent}
              </span>
            </h2>

            <p className="mx-auto mt-1.5 max-w-[520px] text-[12px] leading-[1.55] text-[#4b5563]">
              {waysToContactContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;

              return (
                <article
                  key={channel.id}
                  className="flex flex-col items-center justify-between rounded-[22px] border border-[#eceef6] bg-white px-4 py-6 text-center shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
                >
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full ${channel.iconBoxClass}`}
                    >
                      <Icon
                        className="h-4 w-4 stroke-[2.1]"
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="mt-3.5 text-[13.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {channel.title}
                    </h3>

                    <p className="mt-1.5 max-w-[165px] text-[9.5px] leading-[1.5] text-[#64748b]">
                      {channel.description}
                    </p>
                  </div>

                  <span
                    className={`mt-4 inline-flex items-center rounded-full px-2.5 py-1 text-[7px] font-extrabold uppercase tracking-[0.13em] ${
                      channel.statusTone === "available"
                        ? "bg-[#eef2fd] text-[#2563eb]"
                        : "border border-[#f2dec0] bg-[#fcf2e2] text-[#8a5314]"
                    }`}
                  >
                    {channel.statusBadge}
                  </span>
                </article>
              );
            })}
          </div>

          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#dce6fb] bg-[#f1f5fe] px-4 py-3.5 sm:items-center sm:px-5">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.2] text-[#2563eb] sm:mt-0"
              aria-hidden="true"
            />
            <p className="text-[10.5px] font-medium leading-[1.55] text-[#1e3a8a]">
              {waysToContactContent.footerNotice}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Section 03: Tell us what you need (Pure white background) */}
      <section
        id={enquirySectionContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {enquirySectionContent.step}
              </span>
              <span className="text-[#9d175d]">
                {enquirySectionContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {enquirySectionContent.headingPrefix}
              <span className="text-[#b81d78]">
                {enquirySectionContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {enquirySectionContent.description}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left form card */}
            <form
              onSubmit={handleEnquirySubmit}
              className="rounded-[26px] border border-[#eceef6] bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.04)] sm:p-8 lg:col-span-8"
            >
              <div>
                <p className="text-[10.5px] font-extrabold text-[#0c1438]">
                  I’m contacting you as
                </p>

                <div className="mt-2 inline-flex rounded-full bg-[#f1f3f9] p-1">
                  {(["Personal", "Business"] as const).map((mode) => {
                    const active = accountType === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setAccountType(mode)}
                        className={`rounded-full px-4 py-1.5 text-[10.5px] font-bold transition ${
                          active
                            ? "bg-[#070624] text-white shadow-xs"
                            : "text-[#475569] hover:text-[#0c1438]"
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="enquiry-topic"
                  className="block text-[10.5px] font-extrabold text-[#0c1438]"
                >
                  What is this about? <span className="text-[#e1187d]">*</span>
                </label>
                <select
                  id="enquiry-topic"
                  value={enquiryTopic}
                  onChange={(e) => setEnquiryTopic(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                >
                  <option value="">Choose...</option>
                  {enquirySectionContent.topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-first-name"
                    className="block text-[10.5px] font-extrabold text-[#0c1438]"
                  >
                    First name <span className="text-[#e1187d]">*</span>
                  </label>
                  <input
                    id="enquiry-first-name"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-last-name"
                    className="block text-[10.5px] font-extrabold text-[#0c1438]"
                  >
                    Last name <span className="text-[#e1187d]">*</span>
                  </label>
                  <input
                    id="enquiry-last-name"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-[10.5px] font-extrabold text-[#0c1438]"
                  >
                    Email <span className="text-[#e1187d]">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-[10.5px] font-extrabold text-[#0c1438]"
                  >
                    Phone{" "}
                    <span className="font-normal text-[#94a3b8]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="enquiry-reply-method"
                  className="block text-[10.5px] font-extrabold text-[#0c1438]"
                >
                  Preferred way to reply
                </label>
                <select
                  id="enquiry-reply-method"
                  value={replyMethod}
                  onChange={(e) => setReplyMethod(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                >
                  {enquirySectionContent.replyMethods.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="enquiry-message"
                  className="block text-[10.5px] font-extrabold text-[#0c1438]"
                >
                  Your message <span className="text-[#e1187d]">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  maxLength={1500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#e2e6f0] bg-white p-3.5 text-[11.5px] text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                />
                <div className="mt-1 flex items-center justify-between gap-2 text-[8.5px] text-[#94a3b8]">
                  <span>
                    Don’t include passwords, one-time codes or card details.
                  </span>
                  <span className="font-semibold text-[#64748b]">
                    {message.length} / 1,500
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setAcceptedPrivacy((prev) => !prev)}
                  className="flex w-full items-center gap-2.5 rounded-xl border border-[#e2e6f0] bg-[#fafbfe] px-3.5 py-2.5 text-left"
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      acceptedPrivacy
                        ? "border-[#e1187d] bg-[#e1187d] text-white"
                        : "border-[#cbd5e1] bg-white"
                    }`}
                  >
                    {acceptedPrivacy && (
                      <Check
                        className="h-2.5 w-2.5 stroke-[3]"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="text-[10px] text-[#475569]">
                    I’ve read the{" "}
                    <Link
                      href="/privacy"
                      onClick={(e) => e.stopPropagation()}
                      className="font-semibold text-[#2563eb] underline hover:text-[#1d4ed8]"
                    >
                      privacy notice
                    </Link>{" "}
                    and understand how my enquiry will be handled.
                  </span>
                </button>
              </div>

              {enquiryNotice && (
                <div className="mt-4 rounded-xl border border-[#f8d7e8] bg-[#fdf2f8] px-3.5 py-2.5 text-[10.5px] font-medium text-[#831843]">
                  {enquiryNotice}
                </div>
              )}

              <div className="mt-5 flex justify-end border-t border-[#f1f3f9] pt-4">
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[11.5px] font-bold text-white shadow-[0_8px_20px_rgba(226,24,125,0.35)] transition hover:brightness-110"
                >
                  <span>Send enquiry</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </form>

            {/* Right helper cards */}
            <div className="space-y-4 lg:col-span-4">
              {enquirySectionContent.sideCards.map((card) => (
                <article
                  key={card.id}
                  className="rounded-2xl border border-[#eceef6] bg-white p-5 shadow-[0_6px_20px_rgba(15,23,42,0.03)]"
                >
                  <h3 className="text-[12.5px] font-extrabold text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-[10.5px] leading-[1.5] text-[#4b5563]">
                    {card.description}
                  </p>

                  {card.linkLabel && card.linkHref && (
                    <div className="mt-2.5">
                      <Link
                        href={card.linkHref}
                        className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#c81878] transition hover:underline"
                      >
                        <span>{card.linkLabel}</span>
                        <ChevronRight
                          className="h-3 w-3 shrink-0 stroke-[2.2]"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section 04: Making a complaint (Dark skyline banner) */}
      <section
        id={complaintsContent.id}
        className="relative w-full overflow-hidden bg-[#19112e] px-4 py-16 text-white sm:px-8 lg:px-12"
      >
        <div className="absolute inset-0">
          <Image
            src={complaintsContent.bgImage}
            alt={complaintsContent.bgAlt}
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
                {complaintsContent.step}
              </span>
              <span className="text-[#e8b4d0]">
                {complaintsContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[40px] lg:leading-[1.14]">
              {complaintsContent.headingPrefix}
              <span className="text-[#f472b6]">
                {complaintsContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2 text-[12px] leading-[1.55] text-white/80">
              {complaintsContent.description}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {complaintsContent.steps.map((stepItem) => (
              <div
                key={stepItem.id}
                className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 shadow-[0_10px_26px_rgba(10,8,24,0.28)] backdrop-blur-md"
              >
                <span
                  className={`inline-block h-6 w-7 rounded-md shadow-xs ${stepItem.badgeClass}`}
                  aria-hidden="true"
                />

                <h3 className="mt-3.5 text-[13px] font-extrabold text-white">
                  {stepItem.title}
                </h3>

                <p className="mt-1 text-[10px] leading-[1.5] text-white/75">
                  {stepItem.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 text-[10px] text-white/85 backdrop-blur-md">
            <FileText
              className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#93c5fd]"
              aria-hidden="true"
            />
            <p>{complaintsContent.codeNotice}</p>
          </div>
        </div>
      </section>

      {/* 5. Split Section: Contact us in a way that works for you (Pure white background) */}
      <section id={accessibilitySplitContent.id} className="w-full bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative min-h-[260px] w-full bg-[#1e293b] sm:min-h-[340px] lg:col-span-6 lg:min-h-[380px]">
            <Image
              src={accessibilitySplitContent.image}
              alt={accessibilitySplitContent.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-6 lg:px-14 lg:py-16">
            <div className="max-w-[460px]">
              <span className="inline-flex items-center rounded-full bg-[#eef2fd] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#2563eb]">
                {accessibilitySplitContent.badge}
              </span>

              <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[28px] sm:leading-[1.2]">
                {accessibilitySplitContent.heading}
              </h2>

              <ul className="mt-4 space-y-2.5">
                {accessibilitySplitContent.checklist.map((item) => (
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

              <div className="mt-5">
                <Link
                  href={accessibilitySplitContent.ctaHref}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                >
                  <span>{accessibilitySplitContent.ctaLabel}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Urgent Topic Cards + Section 05: Where we are (Soft lilac #f8f3fc background) */}
      <section
        id={officesContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {urgentTopicCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-[24px] border border-[#ece4f5] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-8"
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

                  {card.ctaLabel && card.ctaHref && (
                    <div className="mt-4">
                      <Link
                        href={card.ctaHref}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                      >
                        <span>{card.ctaLabel}</span>
                        <ChevronRight
                          className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Section 05: Where we are */}
          <div className="mt-14">
            <div className="text-center">
              <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {officesContent.step}
                </span>
                <span className="text-[#9d175d]">{officesContent.eyebrow}</span>
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
                {officesContent.headingPrefix}
                <span className="text-[#b81d78]">
                  {officesContent.headingAccent}
                </span>
              </h2>

              <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
                {officesContent.description}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {officesContent.cards.map((office) => (
                <article
                  key={office.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#ece4f5] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
                >
                  <div>
                    <div className="relative h-[132px] w-full overflow-hidden bg-[#1e293b]">
                      <Image
                        src={office.image}
                        alt={office.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="p-5 pb-2">
                      <h3 className="text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                        {office.title}
                      </h3>

                      <p className="mt-1 text-[10.5px] leading-[1.55] text-[#4b5563]">
                        {office.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pt-2 pb-5">
                    <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-2.5 py-1 text-[7px] font-extrabold uppercase tracking-[0.13em] text-[#8a5314]">
                      {office.badge}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Section 06: Contact Support FAQs (Soft ice-lavender #f8f9fe background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-[#f8f9fe] px-4 py-14 sm:px-8 lg:px-12"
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

      {/* 8. Section 07: More help (Pure white background) */}
      <section
        id={moreHelpContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {moreHelpContent.step}
              </span>
              <span className="text-[#9d175d]">{moreHelpContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {moreHelpContent.headingPrefix}
              <span className="text-[#b81d78]">
                {moreHelpContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {moreHelpContent.cards.map((card) => (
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

      {/* 9. Bottom CTA Banner: We're here to help (Dark gradient banner) */}
      <section
        id={bottomCtaContent.id}
        className="relative w-full overflow-hidden bg-[#0c071c] bg-[radial-gradient(ellipse_55%_95%_at_92%_12%,rgba(131,20,88,0.62)_0%,rgba(66,13,56,0.28)_48%,transparent_78%),radial-gradient(ellipse_50%_80%_at_12%_92%,rgba(34,20,78,0.65)_0%,transparent_70%),linear-gradient(115deg,#0f0a24_0%,#140921_55%,#2b0b28_100%)] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-[1120px] flex-col items-stretch justify-between gap-8 md:flex-row md:items-center">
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
    </>
  );
}
