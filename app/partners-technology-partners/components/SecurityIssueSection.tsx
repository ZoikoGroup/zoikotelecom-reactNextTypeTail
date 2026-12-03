import Image from "next/image";
import Link from "next/link";

const securityBullets = [
  "Don’t include exploit details in a partnership enquiry",
  "Don’t test against Zoiko systems without permission",
] as const;

export default function SecurityIssueSection() {
  return (
    <section className="mx-auto w-full max-w-[1248px] px-6 py-4">
      <div className="grid grid-cols-1 overflow-hidden rounded-[34px] border border-[#E3E6F2] bg-white lg:grid-cols-2">
        {/* Left Image Column */}
        <figure
          className="relative min-h-[260px] w-full overflow-hidden lg:min-h-[446px]"
          style={{
            background:
              "linear-gradient(144deg, #141E63 0%, #7B3FE4 62%, #E0127C 100%)",
          }}
        >
          <Image
            src="/Images/partners-technology-partners/security-developer-at-work.webp"
            alt="Developer at work"
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
        </figure>

        {/* Right Content Column */}
        <div className="flex flex-col items-start justify-start px-7 py-9 sm:px-[34px] lg:pb-[120px] lg:pt-[35px]">
          <span
            className="inline-flex items-center rounded-full bg-[#FCE7F1] px-[11px] pb-[6px] pt-[5px] text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#A3237D]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Security
          </span>

          <h3
            className="mt-3 text-[26px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#0A1446]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Found a security issue?
          </h3>

          <p className="mt-2.5 text-[15px] leading-[24px] text-[#1E1B2E]">
            This page is for partnership enquiries. Please don’t report
            vulnerabilities here — use our dedicated security reporting route
            instead, so it reaches the right team quickly.
          </p>

          <ul className="mt-4 flex flex-col gap-[10px]">
            {securityBullets.map((item) => (
              <li key={item} className="flex items-start gap-[10px]">
                <span className="mt-[2px] flex h-[21px] w-5 shrink-0 items-center justify-center">
                  <Image
                    src="/Images/partners-technology-partners/icons/security-alert-bullet.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                </span>
                <span className="text-[15px] leading-[24px] text-[#3A4268]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <Link
              href="/vulnerability-policy"
              className="inline-flex items-center gap-[6px] text-[14px] font-semibold text-[#E0127C] transition hover:opacity-80"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              <span>Contact support</span>
              <Image
                src="/Images/partners-technology-partners/icons/link-arrow-right.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
