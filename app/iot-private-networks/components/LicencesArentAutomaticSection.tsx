import { TriangleAlert } from "lucide-react";

const sectionContent = {
  id: "spectrum",
  step: "03",
  eyebrow: "SPECTRUM",
  headingPrefix: "Licences ",
  headingAccent: "aren’t automatic",
  description:
    "Ofcom has different licence routes, each with its own conditions. An availability map is not a licence.",
  disclaimer:
    "Frequency availability, fees, power limits and grant all depend on the process and your site.",
} as const;

interface LicenceRouteCard {
  id: "shared-access" | "local-access";
  eyebrow: string;
  eyebrowClass: string;
  surfaceClass: string;
  title: string;
  description: string;
}

const licenceRoutes: readonly LicenceRouteCard[] = [
  {
    id: "shared-access",
    eyebrow: "OFCOM ROUTE",
    eyebrowClass: "text-[#e1187d]",
    surfaceClass:
      "border-[#f4d7e6] bg-[linear-gradient(135deg,#fdf0f7_0%,#ffffff_62%)]",
    title: "Shared Access",
    description:
      "Local use of shared bands, with conditions that depend on the licence class, location and coordination.",
  },
  {
    id: "local-access",
    eyebrow: "OFCOM ROUTE",
    eyebrowClass: "text-[#7c3aed]",
    surfaceClass:
      "border-[#e6def8] bg-[linear-gradient(135deg,#f4f0fd_0%,#ffffff_62%)]",
    title: "Local Access",
    description:
      "Using spectrum a national licensee isn’t using locally — subject to agreement and process.",
  },
] as const;

export default function LicencesArentAutomaticSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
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

          <p className="mx-auto mt-1.5 max-w-[560px] text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Two-column Ofcom route cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {licenceRoutes.map((route) => (
            <article
              key={route.id}
              className={`rounded-3xl border p-6 shadow-[0_8px_24px_rgba(15,23,42,0.03)] sm:p-7 ${route.surfaceClass}`}
            >
              <p
                className={`text-[9px] font-extrabold uppercase tracking-[0.16em] ${route.eyebrowClass}`}
              >
                {route.eyebrow}
              </p>

              <h3 className="mt-1.5 text-[16px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                {route.title}
              </h3>

              <p className="mt-1.5 max-w-[440px] text-[11.5px] leading-[1.58] text-[#4b5563]">
                {route.description}
              </p>
            </article>
          ))}
        </div>

        {/* Full-width amber regulatory warning bar */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#f5d89e] bg-[#fdf5e6] px-4 py-3 text-[11.5px] font-medium text-[#8a5314] sm:px-5">
          <TriangleAlert
            className="h-4 w-4 shrink-0 stroke-[2] text-[#a16207]"
            aria-hidden="true"
          />
          <span>{sectionContent.disclaimer}</span>
        </div>
      </div>
    </section>
  );
}
