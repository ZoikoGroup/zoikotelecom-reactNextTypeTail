import { Briefcase, Info, Lock, Shield, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "ways-you-will-sign-in",
  step: "01",
  eyebrow: "SIGNING IN",
  headingPrefix: "Ways you’ll ",
  headingAccent: "sign in",
  description: "Only methods our identity team has approved will appear.",
  notice:
    "Partner sign-in isn’t available yet, so there’s nothing to enter on this page. Looking for your personal or business account? Use MyZoiko instead.",
} as const;

interface SignInMethodCardItem {
  id: "passkey" | "company-sso" | "password-two-step";
  title: string;
  description: string;
  badge: string;
  icon: LucideIcon;
  iconBoxClass: string;
}

const signInMethodCards: readonly SignInMethodCardItem[] = [
  {
    id: "passkey",
    title: "Passkey",
    description:
      "Sign in with your device’s fingerprint, face or PIN — no password to steal.",
    badge: "PREFERRED",
    icon: Lock,
    iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
  },
  {
    id: "company-sso",
    title: "Company single sign-on",
    description: "Use your organisation’s own sign-in, where approved.",
    badge: "IF APPROVED",
    icon: Briefcase,
    iconBoxClass: "bg-[#e8effd] text-[#2563eb]",
  },
  {
    id: "password-two-step",
    title: "Password + two-step",
    description: "A fallback with a second step, such as an authenticator app.",
    badge: "FALLBACK",
    icon: Shield,
    iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
  },
] as const;

export default function WaysYouWillSignInSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 pb-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Top informational notice bar */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#dce6fb] bg-[#f1f5fe] px-4 py-3.5 sm:items-center sm:px-5">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.2] text-[#2563eb] sm:mt-0"
            aria-hidden="true"
          />
          <p className="text-[11px] font-medium leading-[1.55] text-[#1e3a8a]">
            {sectionContent.notice}
          </p>
        </div>

        {/* Centered section header */}
        <div className="mt-10 text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
            {sectionContent.headingPrefix}
            <span className="text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Three-column sign-in method cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {signInMethodCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                className="flex flex-col items-center justify-between rounded-[24px] border border-[#eceef6] bg-white px-6 py-7 text-center shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
              >
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBoxClass}`}
                  >
                    <Icon className="h-4 w-4 stroke-[2.1]" aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 max-w-[235px] text-[10.5px] leading-[1.55] text-[#64748b]">
                    {card.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                  {card.badge}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
