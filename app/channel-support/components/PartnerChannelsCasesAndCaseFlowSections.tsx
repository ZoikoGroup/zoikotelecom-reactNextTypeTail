import Link from "next/link";
import {
  Check,
  ChevronRight,
  Eye,
  FileText,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  PenLine,
  Phone,
  Share2,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 02: Contact Channels - Ways to reach us                            */
/* -------------------------------------------------------------------------- */

const channelsContent = {
  id: "partner-contact-channels",
  step: "02",
  eyebrow: "CONTACT CHANNELS",
  headingPrefix: "Ways to ",
  headingAccent: "reach us",
  description:
    "Channel availability will come from our operations team — we don’t show hours we can’t confirm.",
} as const;

interface ChannelCardItem {
  id: "support-case" | "phone" | "email" | "live-chat";
  title: string;
  description: string;
  statusBadge: string;
  icon: LucideIcon;
  iconBoxClass: string;
}

const channelCards: readonly ChannelCardItem[] = [
  {
    id: "support-case",
    title: "Support case",
    description: "For most issues — tracked with a reference.",
    statusBadge: "AFTER SIGN-IN",
    icon: FileText,
    iconBoxClass: "bg-[#e8effd] text-[#2f6df6]",
  },
  {
    id: "phone",
    title: "Phone",
    description: "For urgent impact and callbacks.",
    statusBadge: "HOURS TO BE CONFIRMED",
    icon: Phone,
    iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
  },
  {
    id: "email",
    title: "Email",
    description: "For non-urgent questions.",
    statusBadge: "ADDRESS TO BE CONFIRMED",
    icon: Mail,
    iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
  },
  {
    id: "live-chat",
    title: "Live chat",
    description: "Quick questions, where offered.",
    statusBadge: "AVAILABILITY TO BE CONFIRMED",
    icon: MessageSquare,
    iconBoxClass: "bg-[#fce7f3] text-[#db2777]",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 03: Partner Support Home - Your cases, in one place                */
/* -------------------------------------------------------------------------- */

const supportHomeContent = {
  id: "partner-support-home",
  badge: "COMING SOON",
  step: "03",
  eyebrow: "PARTNER SUPPORT HOME",
  headingPrefix: "Your cases, ",
  headingAccent: "in one place",
  description: "After you sign in, you’ll see only your organisation’s cases.",
  checklist: [
    "Open, awaiting-you and resolved cases at a glance",
    "Start a new case in four guided steps",
    "Follow updates in a timeline",
    "Switch between organisations you’re authorised for",
  ],
  learnMoreLink: {
    label: "About partner sign-in",
    href: "/partners/sign-in",
  },
  preview: {
    brandLabel: "PARTNER SUPPORT",
    navItems: ["Cases", "New case", "Help articles", "Contact"],
    metrics: [
      { id: "open", value: "—", label: "Open" },
      { id: "awaiting-you", value: "—", label: "Awaiting you" },
      { id: "resolved", value: "—", label: "Resolved" },
    ],
    footerLeft: "Sign-in required",
    footerRight: "Not live yet",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Section 04: Opening a Case - Four steps, nothing sent twice                */
/* -------------------------------------------------------------------------- */

const openingCaseContent = {
  id: "opening-a-case",
  step: "04",
  eyebrow: "OPENING A CASE",
  headingPrefix: "Four steps, ",
  headingAccent: "nothing sent twice",
  description:
    "You’ll get a case reference only once we’ve actually received it.",
} as const;

interface CaseStepItem {
  id:
    | "topic"
    | "service-and-impact"
    | "description"
    | "review"
    | "reference"
    | "updates";
  title: string;
  description: string;
  icon: LucideIcon;
  cardClass: string;
}

const caseSteps: readonly CaseStepItem[] = [
  {
    id: "topic",
    title: "Topic",
    description: "Choose what it’s about.",
    icon: Layers,
    cardClass: "bg-[#e1187d] text-white ring-4 ring-[#fce7f3]",
  },
  {
    id: "service-and-impact",
    title: "Service & impact",
    description: "Which service, and how badly.",
    icon: Share2,
    cardClass: "bg-[#7c3aed] text-white ring-4 ring-[#f3e8ff]",
  },
  {
    id: "description",
    title: "Description",
    description: "What happened — no secrets.",
    icon: PenLine,
    cardClass: "bg-[#2563eb] text-white ring-4 ring-[#e0ecff]",
  },
  {
    id: "review",
    title: "Review",
    description: "Check before sending.",
    icon: Eye,
    cardClass: "bg-[#9d1777] text-white ring-4 ring-[#fce7f3]",
  },
  {
    id: "reference",
    title: "Reference",
    description: "Given on receipt.",
    icon: Check,
    cardClass: "bg-[#f59e0b] text-white ring-4 ring-[#fef3c7]",
  },
  {
    id: "updates",
    title: "Updates",
    description: "Replies in your timeline.",
    icon: MessageSquare,
    cardClass: "bg-[#67e8f9] text-[#0c1438] ring-4 ring-[#cffafe]",
  },
] as const;

export default function PartnerChannelsCasesAndCaseFlowSections() {
  return (
    <div className="w-full">
      {/* 1. Section 02: Ways to reach us (Soft lavender-white background) */}
      <section
        id={channelsContent.id}
        className="w-full bg-[#faf8fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Centered header */}
          <div className="mx-auto max-w-[640px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {channelsContent.step}
              </span>
              <span className="text-[#9d175d]">{channelsContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {channelsContent.headingPrefix}
              <span className="text-[#b81d78]">
                {channelsContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {channelsContent.description}
            </p>
          </div>

          {/* 4-column contact channel cards */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {channelCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.id}
                  className="flex flex-col items-center justify-between rounded-[22px] border border-[#eceef6] bg-white px-5 py-6 text-center shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
                >
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBoxClass}`}
                    >
                      <Icon
                        className="h-4 w-4 stroke-[2.1]"
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="mt-3.5 text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-[10.5px] leading-[1.5] text-[#64748b]">
                      {card.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                    {card.statusBadge}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Section 03: Your cases, in one place (White background) */}
      <section
        id={supportHomeContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left column: badge, step, heading, checklist & link */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                {supportHomeContent.badge}
              </span>

              <p className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {supportHomeContent.step}
                </span>
                <span className="text-[#9d175d]">
                  {supportHomeContent.eyebrow}
                </span>
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.12]">
                {supportHomeContent.headingPrefix}
                <span className="text-[#b81d78]">
                  {supportHomeContent.headingAccent}
                </span>
              </h2>

              <p className="mt-2.5 text-[12px] leading-[1.55] text-[#4b5563]">
                {supportHomeContent.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {supportHomeContent.checklist.map((item) => (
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
                  href={supportHomeContent.learnMoreLink.href}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                >
                  <span>{supportHomeContent.learnMoreLink.label}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right column: Partner Support Home UI preview mockup */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[22px] border border-[#e7eaf3] bg-[#f8f9fc] p-3 shadow-[0_12px_32px_rgba(15,23,42,0.05)] sm:p-4">
                <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#e8ebf4] bg-white sm:grid-cols-12">
                  {/* Left dark navy sidebar */}
                  <div className="bg-[#090829] p-4 text-white sm:col-span-4">
                    <p className="text-[7px] font-extrabold uppercase tracking-[0.18em] text-white/55">
                      {supportHomeContent.preview.brandLabel}
                    </p>

                    <div className="mt-3 space-y-1.5">
                      {supportHomeContent.preview.navItems.map(
                        (navLabel, idx) => (
                          <div
                            key={navLabel}
                            className={`rounded-lg px-3 py-2 text-[10px] font-bold ${
                              idx === 0
                                ? "bg-white/15 text-white"
                                : "text-white/75"
                            }`}
                          >
                            {navLabel}
                          </div>
                        ),
                      )}
                    </div>
                  </div>

                  {/* Right dashboard area */}
                  <div className="flex flex-col justify-between bg-[#fafbfe] p-4 sm:col-span-8 sm:p-5">
                    <div>
                      {/* 3 summary metric cards */}
                      <div className="grid grid-cols-3 gap-2.5">
                        {supportHomeContent.preview.metrics.map((metric) => (
                          <div
                            key={metric.id}
                            className="rounded-xl border border-[#eceef6] bg-white px-3 py-2.5"
                          >
                            <p className="text-[13px] font-extrabold leading-none text-[#0c1438]">
                              {metric.value}
                            </p>
                            <p className="mt-1 text-[8.5px] font-medium text-[#64748b]">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* 3 placeholder case rows */}
                      <div className="mt-4 space-y-3">
                        {[0, 1, 2].map((rowIndex) => (
                          <div
                            key={rowIndex}
                            className="flex items-center justify-between gap-3 border-b border-[#f1f3f9] pb-2.5 last:border-b-0 last:pb-0"
                          >
                            <span className="shrink-0 text-[9px] font-semibold text-[#94a3b8]">
                              Case —
                            </span>
                            <div className="h-1.5 flex-1 rounded-full bg-[#e5e8f2]" />
                            <span className="shrink-0 text-[9px] font-semibold text-[#94a3b8]">
                              Status —
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom dark status strip */}
                    <div className="mt-5 flex items-center justify-between gap-2 rounded-xl bg-[#090829] px-3.5 py-2.5 text-[9.5px] font-bold text-white">
                      <span className="inline-flex items-center gap-1.5">
                        <Lock
                          className="h-3 w-3 stroke-[2.2] text-[#f3a8cc]"
                          aria-hidden="true"
                        />
                        <span>{supportHomeContent.preview.footerLeft}</span>
                      </span>

                      <span className="text-white/75">
                        {supportHomeContent.preview.footerRight}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section 04: Four steps, nothing sent twice (Soft lilac-pink background) */}
      <section
        id={openingCaseContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Centered header */}
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {openingCaseContent.step}
              </span>
              <span className="text-[#9d175d]">
                {openingCaseContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {openingCaseContent.headingPrefix}
              <span className="text-[#b81d78]">
                {openingCaseContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {openingCaseContent.description}
            </p>
          </div>

          {/* 6-step horizontal flow */}
          <div className="relative mt-10">
            {/* Connecting track behind step tiles on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-[8%] left-[8%] hidden h-[2px] bg-gradient-to-r from-[#e1187d] via-[#3b82f6] to-[#67e8f9] opacity-75 lg:block"
            />

            <div className="relative z-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
              {caseSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.id}
                    className="flex flex-col items-center text-center"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${step.cardClass}`}
                    >
                      <Icon
                        className="h-4 w-4 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="mt-3.5 text-[12.5px] font-extrabold leading-snug tracking-[-0.01em] text-[#0c1438]">
                      {step.title}
                    </h3>

                    <p className="mt-1 max-w-[140px] text-[9.5px] leading-[1.45] text-[#64748b]">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
