import Link from "next/link";
import SectionHeader from "./SectionHeader";

type StatusTone = "published" | "none" | "confirming";

interface RegisterRow {
  item: string;
  href?: string;
  status: string;
  tone: StatusTone;
  date: string;
}

const registerRows: readonly RegisterRow[] = [
  {
    item: "ESG Policy",
    href: "/legal-esg-policy",
    status: "Published",
    tone: "published",
    date: "Approved 4 May 2024 (as stated in the policy)",
  },
  {
    item: "Privacy Policy",
    href: "/privacy-policy",
    status: "Published",
    tone: "published",
    date: "Date shown on the policy",
  },
  {
    item: "Modern Slavery Policy",
    href: "/legal-modern-slavery-policy",
    status: "Published",
    tone: "published",
    date: "Date shown on the policy",
  },
  {
    item: "Vulnerability Policy",
    href: "/legal-vulnerability-policy",
    status: "Published",
    tone: "published",
    date: "Date shown on the policy",
  },
  {
    item: "Board committees",
    status: "None published",
    tone: "none",
    date: "We won’t list committees that haven’t been confirmed",
  },
  {
    item: "Executive team profiles",
    status: "Being confirmed",
    tone: "confirming",
    date: "Shown only once each person approves their profile",
  },
  {
    item: "Annual governance report",
    status: "Not published",
    tone: "none",
    date: "No report has been published yet",
  },
] as const;

const statusStyles: Record<
  StatusTone,
  { bg: string; dot: string; text: string }
> = {
  published: { bg: "#E3F8EF", dot: "#0E8A5F", text: "#0E8A5F" },
  none: { bg: "#ECEDF2", dot: "#5B6480", text: "#5B6480" },
  confirming: { bg: "#FFF3DA", dot: "#9A6400", text: "#9A6400" },
};

export default function GovernanceRegisterSection() {
  return (
    <section
      aria-labelledby="leadership-section-04"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(245, 243, 255, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[27.99px]">
        <SectionHeader
          number="04"
          eyebrow="What’s published"
          align="left"
          headingId="leadership-section-04"
          title={
            <>
              Governance <span className="text-[#A3237D]">register</span>
            </>
          }
          subtitle="What exists publicly today — and what doesn’t yet."
        />

        <div className="w-full overflow-x-auto rounded-[26px] border border-[#E3E8F4] bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left lg:table-fixed">
            <colgroup>
              <col className="lg:w-[281.08px]" />
              <col className="lg:w-[185.78px]" />
              <col className="lg:w-[224.09px]" />
              <col className="lg:w-[507.05px]" />
            </colgroup>

            <thead>
              <tr className="bg-[#0A1446]">
                <th
                  scope="col"
                  className="px-[20px] pt-[16px] pb-[17.5px] text-[12px] font-extrabold uppercase tracking-[0.1em] text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Item
                </th>
                <th
                  scope="col"
                  className="px-[20px] pt-[16px] pb-[17.5px] text-[12px] font-extrabold uppercase tracking-[0.1em] text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Where
                </th>
                <th
                  scope="col"
                  className="px-[20px] pt-[16px] pb-[17.5px] text-[12px] font-extrabold uppercase tracking-[0.1em] text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-[20px] pt-[16px] pb-[17.5px] text-[12px] font-extrabold uppercase tracking-[0.1em] text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Date
                </th>
              </tr>
            </thead>

            <tbody>
              {registerRows.map((row) => {
                const badge = statusStyles[row.tone];
                return (
                  <tr key={row.item} className="border-t border-[#EDF0F7]">
                    <td className="px-[20px] pt-[14.5px] pb-[21.5px] text-[14px] font-extrabold leading-[1.6] text-[#0A1446]">
                      {row.item}
                    </td>
                    <td className="px-[20px] pt-[14.5px] pb-[21.5px] text-[14px] leading-[1.6]">
                      {row.href ? (
                        <Link
                          href={row.href}
                          className="font-bold text-[#3D7BFF] underline underline-offset-2 transition hover:text-[#0A1446]"
                        >
                          Read the policy
                        </Link>
                      ) : (
                        <span className="font-normal text-[#1E1B2E]">—</span>
                      )}
                    </td>
                    <td className="px-[20px] py-[16px]">
                      <span
                        className="inline-flex items-center gap-[6px] rounded-full px-[11px] pt-[5px] pb-[6px]"
                        style={{ backgroundColor: badge.bg }}
                      >
                        <span
                          aria-hidden="true"
                          className="h-[8px] w-[8px] shrink-0 rounded-[4px]"
                          style={{ backgroundColor: badge.dot }}
                        />
                        <span
                          className="text-[11.5px] font-extrabold leading-none"
                          style={{
                            fontFamily: "var(--font-poppins), sans-serif",
                            color: badge.text,
                          }}
                        >
                          {row.status}
                        </span>
                      </span>
                    </td>
                    <td className="px-[20px] pt-[14.5px] pb-[21.5px] text-[14px] font-normal leading-[22.4px] text-[#1E1B2E]">
                      {row.date}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
