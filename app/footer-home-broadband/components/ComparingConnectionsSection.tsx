import Link from "next/link";

const sectionContent = {
  id: "connection-types",
  step: "02",
  eyebrow: "CONNECTION TYPES",
  headingPrefix: "Comparing ",
  headingAccent: "connections",
  columns: {
    type: "Type",
    howItReachesYou: "How it reaches you",
    worthKnowing: "Worth knowing",
  },
} as const;

interface ConnectionComparisonRow {
  id: "full-fibre" | "part-fibre" | "ultrafast";
  type: string;
  howItReachesYou: string;
  worthKnowingPrefix: string;
  linkLabel?: string;
  linkHref?: string;
  worthKnowingSuffix?: string;
}

const connectionRows: readonly ConnectionComparisonRow[] = [
  {
    id: "full-fibre",
    type: "Full fibre",
    howItReachesYou: "Fibre all the way to your home",
    worthKnowingPrefix: "A technology, not a speed promise — ",
    linkLabel: "learn more",
    linkHref: "/full-fibre",
  },
  {
    id: "part-fibre",
    type: "Part fibre",
    howItReachesYou: "Fibre to the street cabinet, copper to your home",
    worthKnowingPrefix: "Speeds can depend on distance from the cabinet",
  },
  {
    id: "ultrafast",
    type: "Ultrafast",
    howItReachesYou: "A speed category, not a cable type",
    worthKnowingPrefix: "Commonly 300 Mbit/s or more — ",
    linkLabel: "learn more",
    linkHref: "/ultrafast",
  },
] as const;

export default function ComparingConnectionsSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Centered section header */}
        <div className="text-center">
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
        </div>

        {/* Comparison table card */}
        <div className="mt-7 overflow-x-auto rounded-[24px] border border-[#eaecf4] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-[#1b0829] text-white">
                <th
                  scope="col"
                  className="w-[24%] px-6 py-3.5 text-[11px] font-bold tracking-[-0.01em]"
                >
                  {sectionContent.columns.type}
                </th>
                <th
                  scope="col"
                  className="w-[38%] px-6 py-3.5 text-[11px] font-bold tracking-[-0.01em]"
                >
                  {sectionContent.columns.howItReachesYou}
                </th>
                <th
                  scope="col"
                  className="w-[38%] px-6 py-3.5 text-[11px] font-bold tracking-[-0.01em]"
                >
                  {sectionContent.columns.worthKnowing}
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#eef1f7]">
              {connectionRows.map((row) => (
                <tr key={row.id} className="bg-white">
                  <td className="px-6 py-4 text-[12px] font-extrabold text-[#160b2e]">
                    {row.type}
                  </td>
                  <td className="px-6 py-4 text-[11.5px] font-medium text-[#334155]">
                    {row.howItReachesYou}
                  </td>
                  <td className="px-6 py-4 text-[11.5px] font-medium text-[#334155]">
                    <span>{row.worthKnowingPrefix}</span>
                    {row.linkLabel && row.linkHref && (
                      <Link
                        href={row.linkHref}
                        className="font-semibold text-[#160b2e] underline decoration-[#64748b] underline-offset-2 transition hover:text-[#b81d78]"
                      >
                        {row.linkLabel}
                      </Link>
                    )}
                    {row.worthKnowingSuffix && (
                      <span>{row.worthKnowingSuffix}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
