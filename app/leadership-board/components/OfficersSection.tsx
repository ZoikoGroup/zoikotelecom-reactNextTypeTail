import Image from "next/image";
import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { COMPANIES_HOUSE_URL } from "./LeadershipBoardHero";

interface OfficerCard {
  initials: string;
  name: string;
  description: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  avatarBg: string;
  avatarText: string;
  avatarOpacity?: boolean;
  isFormer?: boolean;
  rows: readonly { label: string; value: string }[];
}

const officers: readonly OfficerCard[] = [
  {
    initials: "JT",
    name: "Junior Taylor",
    description: "Listed as a current director of Zoiko Telecom Ltd.",
    badge: "DIRECTOR",
    badgeBg: "#EEF3FF",
    badgeText: "#3D7BFF",
    avatarBg: "#3D7BFF",
    avatarText: "#FFFFFF",
    rows: [
      { label: "Type", value: "Individual" },
      { label: "Status", value: "Current" },
      { label: "Appointment date", value: "See live record" },
    ],
  },
  {
    initials: "ZG",
    name: "ZOIKO GROUP INC",
    description:
      "A company listed as a current director. Shown\nexactly as the register spells it.",
    badge: "CORPORATE DIRECTOR",
    badgeBg: "#EEF3FF",
    badgeText: "#3D7BFF",
    avatarBg: "#E0127C",
    avatarText: "#FFFFFF",
    rows: [
      { label: "Type", value: "Corporate body" },
      { label: "Status", value: "Current" },
      { label: "Appointment date", value: "See live record" },
    ],
  },
  {
    initials: "MG",
    name: "Mandeep Goma",
    description:
      "Listed as a former director. Shown because the\nregister is public — not as a current role.",
    badge: "FORMER",
    badgeBg: "#ECEDF2",
    badgeText: "#6A7088",
    avatarBg: "#FFFFFF",
    avatarText: "#740000",
    avatarOpacity: true,
    isFormer: true,
    rows: [
      { label: "Type", value: "Individual" },
      { label: "Status", value: "Resigned" },
      { label: "Dates", value: "See live record" },
    ],
  },
] as const;

export default function OfficersSection() {
  return (
    <section
      id="officers"
      aria-labelledby="leadership-section-01"
      className="w-full bg-white px-6 py-[50px] sm:px-10 lg:px-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[28px]">
        <SectionHeader
          number="01"
          eyebrow="Officers"
          align="left"
          headingId="leadership-section-01"
          title={
            <>
              Who’s on the <span className="text-[#A3237D]">register</span>
            </>
          }
          subtitle="The people and companies listed on the public register — not marketing profiles. We’ll add biographies and photos only once they’re approved."
        />

        <div className="flex w-full flex-col gap-[26px] lg:flex-row">
          {/* Left Sticky-Height Visual Card */}
          <article
            className="relative flex min-h-[420px] w-full shrink-0 items-end overflow-hidden rounded-[30px] lg:h-[841.19px] lg:w-[420px]"
            style={{
              background:
                "linear-gradient(117deg, rgba(10, 20, 70, 1) 0%, rgba(61, 123, 255, 1) 100%)",
            }}
          >
            <Image
              src="/Images/leadership-board/officers-public-record-57cd11.png"
              alt="Official documents on a desk"
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, rgba(8, 12, 40, 0.95) 0%, rgba(8, 12, 40, 0.1) 70%)",
              }}
            />

            <div className="relative z-10 flex flex-col gap-[8px] p-[30px]">
              <h3
                className="pt-[1px] pb-[2px] text-[26px] font-extrabold leading-[1.2] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                A public record, not a
                <br />
                profile
              </h3>
              <p className="text-[14.5px] font-normal leading-[23.2px] text-white/85">
                This is what Companies House shows. It doesn’t
                <br className="hidden xl:inline" /> describe anyone’s day-to-day
                job title or
                <br className="hidden xl:inline" /> responsibilities, and we
                won’t guess them.
              </p>
            </div>
          </article>

          {/* Right 2x2 + Bottom PSC Grid */}
          <div className="grid flex-1 grid-cols-1 gap-[18px] sm:grid-cols-2">
            {officers.map((officer, index) => (
              <article
                key={officer.name}
                className={`relative flex flex-col gap-[5px] rounded-[24px] p-[24px] shadow-[0px_16px_34px_0px_rgba(10,20,70,0.06)] ${
                  officer.isFormer
                    ? "border border-dashed border-[#E3E8F4] bg-[#F6F7FB]"
                    : "border border-[#E3E8F4] bg-white"
                } ${index === 0 ? "sm:pb-[45.59px]" : ""}`}
              >
                {/* Top-right role badge */}
                <span
                  className="absolute right-[24px] top-[23px] rounded-full px-[12px] pt-[6px] pb-[7px] text-[11px] font-extrabold leading-none tracking-[0.06em]"
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    backgroundColor: officer.badgeBg,
                    color: officer.badgeText,
                  }}
                >
                  {officer.badge}
                </span>

                {/* Initials Avatar */}
                <div
                  className={`flex h-[76px] w-[76px] items-center justify-center rounded-[24px] shadow-[0px_14px_26px_0px_rgba(10,20,70,0.18)] ${
                    officer.avatarOpacity ? "opacity-[0.55]" : ""
                  }`}
                  style={{ backgroundColor: officer.avatarBg }}
                >
                  <span
                    className="text-[26px] font-extrabold"
                    style={{
                      fontFamily: "var(--font-poppins), sans-serif",
                      color: officer.avatarText,
                    }}
                  >
                    {officer.initials}
                  </span>
                </div>

                {/* Name */}
                <h3
                  className="pt-[12px] pb-[1px] text-[20px] font-extrabold leading-[1.25] tracking-[-0.01em] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {officer.name}
                </h3>

                {/* Subtitle */}
                <p className="text-[13.5px] font-normal leading-[21.6px] text-[#4A5372]">
                  {officer.description.split("\n").map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br className="hidden xl:inline" />}
                      {i > 0 ? ` ${line}` : line}
                    </span>
                  ))}
                </p>

                {/* Key/Value list */}
                <dl className="mt-auto flex flex-col gap-[8px] border-t border-dashed border-[#D6DDEE] pt-[23px]">
                  {officer.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <dt className="text-[13px] font-normal leading-[20.8px] text-[#5B6480]">
                        {row.label}
                      </dt>
                      <dd className="text-right text-[13px] font-bold leading-[20.8px] text-[#0A1446]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}

            {/* Amber Notice Card */}
            <div className="flex items-start gap-[14px] rounded-[24px] bg-[#FFF8E6] p-[24px] lg:min-h-[328.58px]">
              <span className="mt-[1px] shrink-0">
                <Image
                  src="/Images/leadership-board/icons/icon-register-notice.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </span>
              <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5A3A00]">
                Officer names are shown exactly as the register spells them. If
                anything here is out of date, the live Companies House record is
                the one to trust — and please{" "}
                <Link
                  href="/contact"
                  className="font-extrabold text-[#8A5A00] underline underline-offset-2"
                >
                  tell us
                </Link>
                .
              </p>
            </div>

            {/* Bottom Full-Width PSC Card */}
            <article
              className="flex flex-col items-start gap-[22px] rounded-[24px] border border-[#EBD7F4] p-[24px] shadow-[0px_16px_34px_0px_rgba(10,20,70,0.06)] sm:col-span-2 sm:flex-row sm:items-center"
              style={{
                background:
                  "linear-gradient(169deg, rgba(255, 244, 250, 1) 0%, rgba(243, 238, 255, 1) 100%)",
              }}
            >
              <div
                className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[24px] shadow-[0px_14px_26px_0px_rgba(10,20,70,0.18)]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(123, 63, 228, 1) 0%, rgba(224, 18, 124, 1) 100%)",
                }}
              >
                <Image
                  src="/Images/leadership-board/icons/icon-psc-building.svg"
                  alt=""
                  width={76}
                  height={76}
                  className="h-[76px] w-[76px]"
                />
              </div>

              <div className="flex flex-col items-start gap-[5px]">
                <span
                  className="rounded-full bg-[#EEF3FF] px-[12px] pt-[6px] pb-[7px] text-[11px] font-extrabold leading-none tracking-[0.06em] text-[#3D7BFF]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  PSC
                </span>

                <h3
                  className="pt-[4px] pb-[1px] text-[20px] font-extrabold leading-[1.25] tracking-[-0.01em] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Zoiko Communications Group Inc
                </h3>

                <p className="text-[13.5px] font-normal leading-[21.6px] text-[#4A5372]">
                  Listed as the current corporate person with significant
                  control.{" "}
                  <a
                    href={`${COMPANIES_HOUSE_URL}/persons-with-significant-control`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-extrabold text-[#7B3FE4] underline underline-offset-2 transition hover:text-[#0A1446]"
                  >
                    See the PSC register →
                  </a>
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
