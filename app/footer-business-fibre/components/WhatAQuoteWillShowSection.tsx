import { Check } from "lucide-react";

const sectionContent = {
  id: "your-quote",
  step: "06",
  eyebrow: "YOUR QUOTE",
  headingPrefix: "What a quote ",
  headingAccent: "will show",
  description:
    "Everything material, before you accept. No example prices are shown here.",
  quoteTitlePrefix: "Quote · version ",
  quotePlaceholder: "—",
  layoutBadge: "EXAMPLE LAYOUT",
  primaryAction: "ACCEPT ONLY CURRENT VERSION",
  secondaryAction: "REQUEST A REVISION",
} as const;

interface QuoteChecklistItem {
  id:
    | "each-site-and-service"
    | "recurring-and-one-off-charges"
    | "contract-term-renewal-termination"
    | "scheduled-price-changes"
    | "service-schedule"
    | "contract-documents-and-expiry";
  text: string;
}

const quoteChecklistItems: readonly QuoteChecklistItem[] = [
  {
    id: "each-site-and-service",
    text: "Each site and the service proposed for it",
  },
  {
    id: "recurring-and-one-off-charges",
    text: "Recurring and one-off charges, with the tax basis (inc. or ex. VAT)",
  },
  {
    id: "contract-term-renewal-termination",
    text: "Contract term, renewal and termination terms",
  },
  {
    id: "scheduled-price-changes",
    text: "Any scheduled price changes, with dates",
  },
  {
    id: "service-schedule",
    text: "Service schedule: response, restoration and exclusions",
  },
  {
    id: "contract-documents-and-expiry",
    text: "Contract documents and the quote’s expiry date",
  },
] as const;

interface QuoteSchemaRow {
  id:
    | "site"
    | "service-and-access-type"
    | "recurring-charges"
    | "one-off-charges"
    | "tax-basis"
    | "term"
    | "scheduled-changes"
    | "expires";
  label: string;
  value: string;
}

const quoteSchemaRows: readonly QuoteSchemaRow[] = [
  {
    id: "site",
    label: "Site",
    value: sectionContent.quotePlaceholder,
  },
  {
    id: "service-and-access-type",
    label: "Service and access type",
    value: sectionContent.quotePlaceholder,
  },
  {
    id: "recurring-charges",
    label: "Recurring charges",
    value: sectionContent.quotePlaceholder,
  },
  {
    id: "one-off-charges",
    label: "One-off charges",
    value: sectionContent.quotePlaceholder,
  },
  {
    id: "tax-basis",
    label: "Tax basis",
    value: sectionContent.quotePlaceholder,
  },
  {
    id: "term",
    label: "Term",
    value: sectionContent.quotePlaceholder,
  },
  {
    id: "scheduled-changes",
    label: "Scheduled changes",
    value: sectionContent.quotePlaceholder,
  },
  {
    id: "expires",
    label: "Expires",
    value: sectionContent.quotePlaceholder,
  },
] as const;

export default function WhatAQuoteWillShowSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left column: step, heading, description & checklist */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {sectionContent.step}
              </span>
              <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {sectionContent.headingPrefix}
              <span className="text-[#b81d78]">
                {sectionContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2 max-w-[420px] text-[12px] leading-[1.55] text-[#4b5563]">
              {sectionContent.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {quoteChecklistItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                    aria-hidden="true"
                  />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: example quote preview card with soft offset backing */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-[26px] bg-[#e9eefc]"
            />

            <div className="relative overflow-hidden rounded-[24px] border border-[#e7eaf3] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.045)] sm:px-7 sm:py-6">
              {/* Top card header */}
              <div className="flex items-center justify-between gap-4 border-b border-[#e5e8f2] pb-3.5">
                <h3 className="text-[14px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                  {sectionContent.quoteTitlePrefix}
                  <span className="text-[#64748b]">
                    {sectionContent.quotePlaceholder}
                  </span>
                </h3>

                <span className="inline-flex shrink-0 items-center rounded-md bg-[#eef0f7] px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#475569]">
                  {sectionContent.layoutBadge}
                </span>
              </div>

              {/* Quote schema rows */}
              <div className="divide-y divide-[#f1f3f9]">
                {quoteSchemaRows.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between gap-4 py-2.5 text-[11px]"
                  >
                    <span className="font-bold text-[#0c1438]">
                      {row.label}
                    </span>
                    <span className="font-medium text-[#94a3b8]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Non-interactive preview action pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-1">
                <span className="inline-flex cursor-not-allowed items-center rounded-md bg-[#fce7f3] px-3.5 py-1.5 text-[8px] font-extrabold uppercase tracking-[0.12em] text-[#be185d]">
                  {sectionContent.primaryAction}
                </span>

                <span className="inline-flex cursor-not-allowed items-center rounded-md bg-[#f1f3f9] px-3.5 py-1.5 text-[8px] font-extrabold uppercase tracking-[0.12em] text-[#64748b]">
                  {sectionContent.secondaryAction}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
