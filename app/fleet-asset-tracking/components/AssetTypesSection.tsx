import Image from "next/image";
import SectionHeading, { Accent } from "./SectionHeading";

const ASSETS = [
  {
    title: "Vehicles",
    text: "Vans, cars and lorries on the move.",
    tag: "Often wired in",
    image: "/Images/fleet-asset-tracking/vehicles.webp",
    alt: "Lorry driving on an open road",
  },
  {
    title: "Trailers",
    text: "Unpowered assets that move between depots.",
    tag: "Battery power",
    image: "/Images/fleet-asset-tracking/trailers.webp",
    alt: "Trailer parked on a road near a depot",
  },
  {
    title: "Tools",
    text: "Smaller items that move between jobs.",
    tag: "Battery / tags",
    image: "/Images/fleet-asset-tracking/tools.webp",
    alt: "Power drill on a workbench",
  },
  {
    title: "Equipment",
    text: "Plant and machinery on site.",
    tag: "Mixed power",
    image: "/Images/fleet-asset-tracking/equipment.webp",
    alt: "Workers and machinery on a construction site",
  },
  {
    title: "Fixed sensors",
    text: "Devices that stay put and report status.",
    tag: "Mains or battery",
    image: "/Images/fleet-asset-tracking/fixed-sensors.webp",
    alt: "Close-up of sensor circuit board electronics",
  },
] as const;

export default function AssetTypesSection() {
  return (
    <section className="w-full bg-[#F4F5FB] py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          eyebrow="What you track"
          title={
            <>
              Different assets, <Accent>different needs</Accent>
            </>
          }
          description="Vehicles and non-vehicle assets need different devices — a passive tag doesn’t have GNSS."
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {ASSETS.map((asset) => (
            <li
              key={asset.title}
              className="overflow-hidden rounded-[14px] bg-white shadow-[0_10px_28px_-14px_rgba(20,27,92,0.2)]"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={asset.image}
                  alt={asset.alt}
                  fill
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="px-4 pb-5 pt-4">
                <h3 className="text-[15px] font-bold text-[#141B5C]">{asset.title}</h3>
                <p className="mt-1 min-h-[36px] text-[12.5px] leading-[1.45] text-[#64748B]">
                  {asset.text}
                </p>
                <span className="mt-3 inline-block rounded-[5px] bg-[#EEF0F8] px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#4B5480]">
                  {asset.tag}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
