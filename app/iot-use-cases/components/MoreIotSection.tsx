import Image from "next/image";
import Link from "next/link";
import SectionHeading, { Accent } from "./SectionHeading";

const LINKS = [
  {
    category: "IoT & Connectivity",
    title: "IoT Solutions",
    text: "Connectivity for business devices.",
    href: "/iot-solutions",
    image: "/Images/iot-use-cases/iot-solutions.webp",
    alt: "Engineer working on a laptop in an electronics lab",
  },
  {
    category: "IoT & Connectivity",
    title: "Fleet & Asset Tracking",
    text: "Requirements for tracking vehicles and equipment.",
    href: "/fleet-asset-tracking",
    image: "/Images/iot-use-cases/fleet-asset-tracking.webp",
    alt: "Driver's hands on a steering wheel at dusk",
  },
  {
    category: "Business",
    title: "Sector Solutions",
    text: "Needs by type of organisation.",
    href: "/sector-solutions",
    image: "/Images/iot-use-cases/sector-solutions.webp",
    alt: "Busy logistics warehouse with yellow crates",
  },
] as const;

export default function MoreIotSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="05"
          eyebrow="Keep exploring"
          title={
            <>
              More <Accent>IoT &amp; connectivity</Accent>
            </>
          }
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {LINKS.map((l) => (
            <li key={l.title}>
              <Link
                href={l.href}
                className="group block h-full overflow-hidden rounded-[14px] bg-white shadow-[0_12px_30px_-14px_rgba(20,27,92,0.25)] transition-shadow hover:shadow-[0_18px_40px_-14px_rgba(20,27,92,0.35)]"
              >
                <div className="relative aspect-[386/190] w-full overflow-hidden">
                  <Image
                    src={l.image}
                    alt={l.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-5 pb-6 pt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#C0168C]">
                    {l.category}
                  </p>
                  <h3 className="mt-1.5 text-[16px] font-bold text-[#141B5C]">{l.title}</h3>
                  <p className="mt-1 text-[12.5px] text-[#64748B]">{l.text}</p>
                  <span className="mt-3 inline-block text-[12.5px] font-bold text-[#E6007E]">
                    Explore →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
