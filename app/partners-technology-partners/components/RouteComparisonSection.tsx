import Link from "next/link";

const comparisonRows = [
  {
    label: "What you do",
    techPartner: "Build, integrate or collaborate",
    reseller: "Sell or refer Zoiko services",
    supplier: "Sell goods or services to Zoiko",
  },
  {
    label: "Where to start",
    techPartner: "Enquiry brief on this page",
    resellerHref: "/become-a-reseller",
    resellerLabel: "Partner Programme",
    supplier: "Our contact route",
  },
  {
    label: "What follows",
    techPartner: "Fit screening and due diligence",
    reseller: "Application and human review",
    supplier: "Procurement process",
  },
  {
    label: "Agreement",
    techPartner: "Only if both sides agree",
    reseller: "Only once approved",
    supplier: "Through procurement",
  },
] as const;

export default function RouteComparisonSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-[34px] px-6 py-[50px]">
      {/* Header */}
      <div className="flex max-w-[760px] flex-col items-center gap-3 text-center">
        <p className="flex items-center justify-center gap-3">
          <span
            className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            04
          </span>
          <span
            className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Which route?
          </span>
        </p>

        <h2
          className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Technology partner, reseller{" "}
          <span className="text-[#A3237D]">
            or
            <br className="hidden sm:inline" /> supplier?
          </span>
        </h2>
      </div>

      {/* Responsive Comparison Table Card */}
      <div className="w-full overflow-hidden rounded-[28px] border border-[#E3E6F2] bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#0A1446] text-white">
                <th
                  scope="col"
                  className="w-[200px] px-[18px] py-4 text-[13.5px] font-bold"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  <span className="sr-only">Attribute</span>
                </th>
                <th
                  scope="col"
                  className="px-[18px] py-4 text-[13.5px] font-bold"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Technology partner
                </th>
                <th
                  scope="col"
                  className="px-[18px] py-4 text-[13.5px] font-bold"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Reseller / channel partner
                </th>
                <th
                  scope="col"
                  className="px-[18px] py-4 text-[13.5px] font-bold"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Supplier
                </th>
              </tr>
            </thead>

            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-t border-[#EEF0F6]">
                  <th
                    scope="row"
                    className="bg-[#F7F9FD] px-[18px] py-[15px] text-[13.5px] font-bold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {row.label}
                  </th>
                  <td className="px-[18px] py-[15px] text-[14px] leading-[22.4px] text-[#1E1B2E]">
                    {row.techPartner}
                  </td>
                  <td className="px-[18px] py-[15px] text-[14px] leading-[22.4px] text-[#1E1B2E]">
                    {"resellerHref" in row ? (
                      <Link
                        href={row.resellerHref}
                        className="underline underline-offset-2 transition hover:text-[#E0127C]"
                      >
                        {row.resellerLabel}
                      </Link>
                    ) : (
                      row.reseller
                    )}
                  </td>
                  <td className="px-[18px] py-[15px] text-[14px] leading-[22.4px] text-[#1E1B2E]">
                    {row.supplier}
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
