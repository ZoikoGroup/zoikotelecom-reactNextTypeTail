import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

const noticeContent = {
  id: "installation-or-switching-notice",
  lead: "Installation or switching?",
  body: " Requirements depend on your property and existing services — check costs, permissions and any phone or care-alarm needs first.",
  ctaLabel: "Ask our team",
  ctaHref: "/contact?topic=ultrafast-installation-switching",
} as const;

export default function InstallationOrSwitchingNotice() {
  return (
    <section
      id={noticeContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-8 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="flex items-start gap-3.5 rounded-[22px] border border-[#f2dec0] bg-[#fcf2e2] px-5 py-4 shadow-[0_4px_14px_rgba(138,83,20,0.04)] sm:items-center sm:px-6">
          <Home
            className="mt-0.5 h-4 w-4 shrink-0 stroke-[2] text-[#7c4a12] sm:mt-0"
            aria-hidden="true"
          />

          <div className="min-w-0 text-[11.5px] leading-[1.55] text-[#6b4416]">
            <p>
              <strong className="font-extrabold text-[#5c3a11]">
                {noticeContent.lead}
              </strong>
              <span>{noticeContent.body}</span>
            </p>

            <div className="mt-1.5">
              <Link
                href={noticeContent.ctaHref}
                className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#c81878] transition hover:underline"
              >
                <span>{noticeContent.ctaLabel}</span>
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
  );
}
