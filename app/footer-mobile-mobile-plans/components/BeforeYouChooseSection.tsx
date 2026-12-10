import Image from "next/image";
import Link from "next/link";

interface QuickCheckCard {
  badge: string;
  badgeBg: string;
  icon: string;
  title: string;
  description: string;
  href: string;
  external?: boolean;
  image: string;
  alt: string;
  tall?: boolean;
}

const QUICK_CHECKS: readonly QuickCheckCard[] = [
  {
    badge: "COVERAGE",
    badgeBg: "#3D7BFF",
    icon: "/Images/footer-mobile-mobile-plans/icons/check-coverage.svg",
    title: "Check coverage where you live and work",
    description:
      "Ofcom’s checker shows predicted indoor and outdoor coverage. Opens in a new tab.",
    href: "https://checker.ofcom.org.uk/en-gb/mobile-coverage",
    external: true,
    image: "/Images/footer-mobile-mobile-plans/check-coverage-street.webp",
    alt: "Residential and high street view representing UK mobile network coverage check",
    tall: true,
  },
  {
    badge: "YOUR PHONE",
    badgeBg: "#7B3FE4",
    icon: "/Images/footer-mobile-mobile-plans/icons/check-unlocked.svg",
    title: "Is your phone unlocked?",
    description: "A locked phone only works on one network.",
    href: "#faqs",
    image: "/Images/footer-mobile-mobile-plans/check-unlocked-phone.webp",
    alt: "Close-up of hands holding an unlocked smartphone",
  },
  {
    badge: "ABROAD",
    badgeBg: "#E0127C",
    icon: "/Images/footer-mobile-mobile-plans/icons/check-abroad.svg",
    title: "Travelling soon?",
    description: "Check roaming before you go.",
    href: "/roaming-international",
    image: "/Images/footer-mobile-mobile-plans/check-travelling-abroad.webp",
    alt: "Traveller checking directions on a mobile phone abroad",
  },
  {
    badge: "STUDENTS",
    badgeBg: "#1FB58F",
    icon: "/Images/footer-mobile-mobile-plans/icons/check-students.svg",
    title: "Student or under 25?",
    description: "See plans for students and young people.",
    href: "/student-youth-plans",
    image: "/Images/footer-mobile-mobile-plans/check-students-friends.webp",
    alt: "Group of students and young friends smiling together outdoors",
  },
  {
    badge: "MORE THAN ONE",
    badgeBg: "#A3237D",
    icon: "/Images/footer-mobile-mobile-plans/icons/check-multiline.svg",
    title: "Need several lines?",
    description: "See how multi-line plans work.",
    href: "/multi-line-plans",
    image: "/Images/footer-mobile-mobile-plans/check-multiline-family.webp",
    alt: "Family at home using connected smartphones together",
  },
] as const;

function QuickCheckCardContent({ card }: { card: QuickCheckCard }) {
  return (
    <>
      <Image
        src={card.image}
        alt={card.alt}
        fill
        sizes={
          card.tall
            ? "(min-width: 1024px) 460px, 100vw"
            : "(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
        }
        className="object-cover transition duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, rgba(6,14,48,0.95) 0%, rgba(6,14,48,0) 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-start">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3 py-[6px] text-[11px] font-extrabold tracking-[0.08em] text-white uppercase"
          style={{ backgroundColor: card.badgeBg }}
        >
          <Image src={card.icon} alt="" width={14} height={14} />
          <span>{card.badge}</span>
        </span>

        <h3
          className={`mt-2.5 leading-[1.2] font-extrabold text-white ${
            card.tall ? "text-[24px] lg:text-[30px]" : "text-[21px]"
          }`}
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          {card.title}
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-white/85">
          {card.description}
        </p>
      </div>
    </>
  );
}

export default function BeforeYouChooseSection() {
  return (
    <section className="bg-[linear-gradient(180deg,#F5F3FF_0%,#FFFFFF_100%)] px-4 py-14 sm:px-8 lg:px-10 lg:py-[72px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="flex items-center justify-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              03
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              BEFORE YOU CHOOSE
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Quick{" "}
            <span className="font-medium italic text-[#A3237D]">checks</span>
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#1E1B2E] sm:text-[17px]">
            A few minutes now can save trouble later.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:auto-rows-[240px]">
          {QUICK_CHECKS.map((card) => (
            <article
              key={card.title}
              className={`group relative flex overflow-hidden rounded-[28px] ${
                card.tall
                  ? "min-h-[340px] md:col-span-2 lg:col-span-1 lg:row-span-2 lg:min-h-0"
                  : "min-h-[240px] lg:min-h-0"
              }`}
            >
              {card.external ? (
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex w-full flex-col justify-end p-[22px]"
                >
                  <QuickCheckCardContent card={card} />
                </a>
              ) : (
                <Link
                  href={card.href}
                  className="relative flex w-full flex-col justify-end p-[22px]"
                >
                  <QuickCheckCardContent card={card} />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
