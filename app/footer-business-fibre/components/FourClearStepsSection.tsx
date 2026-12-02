import Image from "next/image";

const sectionContent = {
  id: "enquiry-to-agreement",
  step: "05",
  eyebrow: "FROM ENQUIRY TO AGREEMENT",
  headingLine1Prefix: "Four clear steps — ",
  headingLine1Accent: "nothing binding",
  headingLine2Accent: "until you accept",
  description: "Sending an enquiry never places an order.",
  bgImage: "/Images/sites/14.png",
  bgAlt:
    "Close-up of dark server rack cabling and illuminated network switch ports",
} as const;

interface JourneyStepCard {
  id: "enquiry" | "consultation" | "versioned-quote" | "separate-acceptance";
  number: string;
  title: string;
  description: string;
  badge: string;
  badgeClass: string;
  numberBadgeClass: string;
}

const journeySteps: readonly JourneyStepCard[] = [
  {
    id: "enquiry",
    number: "1",
    title: "Enquiry",
    description:
      "Your name, organisation and email — phone and notes optional. You’ll get a reference once it’s received.",
    badge: "NON-BINDING",
    badgeClass: "bg-[#f9dce9] text-[#9d175d]",
    numberBadgeClass: "bg-[#e1187d] text-white",
  },
  {
    id: "consultation",
    number: "2",
    title: "Consultation",
    description:
      "We go through your sites, uses, voice, static IP and backup needs.",
    badge: "WITH OUR TEAM",
    badgeClass: "bg-[#eef2ff] text-[#1e293b]",
    numberBadgeClass: "bg-[#7c3aed] text-white",
  },
  {
    id: "versioned-quote",
    number: "3",
    title: "Versioned quote",
    description:
      "Itemised per site, with an expiry date. Ask for changes and you’ll get a new version.",
    badge: "NOT LIVE ONLINE",
    badgeClass: "bg-[#fcf2e2] text-[#8a5314]",
    numberBadgeClass: "bg-[#2f6df6] text-white",
  },
  {
    id: "separate-acceptance",
    number: "4",
    title: "Separate acceptance",
    description:
      "Only an authorised person can accept the current, unexpired version — as its own explicit step.",
    badge: "NOT LIVE ONLINE",
    badgeClass: "bg-[#fcf2e2] text-[#8a5314]",
    numberBadgeClass: "bg-[#a81c6b] text-white",
  },
] as const;

export default function FourClearStepsSection() {
  return (
    <section
      id={sectionContent.id}
      className="relative w-full overflow-hidden bg-[#0c071c] px-4 py-16 text-white sm:px-8 lg:px-12"
    >
      {/* Background network rack image & dark violet-blue overlay */}
      <div className="absolute inset-0">
        <Image
          src={sectionContent.bgImage}
          alt={sectionContent.bgAlt}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#140a26]/90 via-[#150e33]/82 to-[#172554]/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0820]/75 via-transparent to-[#0d0820]/85" />
      </div>

      <div className="relative mx-auto max-w-[1120px]">
        {/* Centered header */}
        <div className="mx-auto max-w-[680px] text-center">
          <p className="flex items-center justify-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#e8b4d0]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[36px] lg:leading-[1.14]">
            <span>{sectionContent.headingLine1Prefix}</span>
            <span className="text-[#f472b6]">
              {sectionContent.headingLine1Accent}
            </span>
            <br />
            <span className="text-[#f472b6]">
              {sectionContent.headingLine2Accent}
            </span>
          </h2>

          <p className="mt-2.5 text-[12px] leading-[1.55] text-white/70">
            {sectionContent.description}
          </p>
        </div>

        {/* Four-column glass step cards with subtle connectors */}
        <div className="relative mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {journeySteps.map((stepItem, index) => (
            <div key={stepItem.id} className="relative flex">
              <article className="flex w-full flex-col justify-between rounded-[22px] border border-white/15 bg-white/[0.06] p-6 shadow-[0_12px_32px_rgba(6,4,18,0.35)] backdrop-blur-md">
                <div>
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-[12px] font-extrabold shadow-sm ${stepItem.numberBadgeClass}`}
                  >
                    {stepItem.number}
                  </span>

                  <h3 className="mt-4 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-white">
                    {stepItem.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.6] text-white/70">
                    {stepItem.description}
                  </p>
                </div>

                <div className="mt-5">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.14em] ${stepItem.badgeClass}`}
                  >
                    {stepItem.badge}
                  </span>
                </div>
              </article>

              {/* Horizontal connector tick between cards on desktop */}
              {index < journeySteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3.5 top-9 hidden h-[2px] w-2 bg-white/35 lg:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
