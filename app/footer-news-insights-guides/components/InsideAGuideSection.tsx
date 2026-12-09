import Image from "next/image";

const guideFeatures = [
  {
    title: "What you need before you start",
    description:
      "Your device, plan or setup — so you don’t get stuck halfway.",
  },
  {
    title: "Steps for your device",
    description: "Only for models we’ve tested. Otherwise, we’ll say so.",
  },
  {
    title: "What should happen",
    description: "Each step tells you what you should see next.",
  },
  {
    title: "Warnings before risky steps",
    description: "Shown before, not after — never colour alone.",
  },
  {
    title: "When to stop",
    description: "And how to reach someone who can help.",
  },
] as const;

const calloutPins = [
  { num: "1", label: "What you need\nfirst", top: 80 },
  { num: "2", label: "Your device", top: 130 },
  { num: "3", label: "Clear steps", top: 200 },
  { num: "4", label: "Safety\nwarnings", top: 262 },
  { num: "5", label: "Where to get\nhelp", top: 340 },
] as const;

export default function InsideAGuideSection() {
  return (
    <section className="mx-auto w-full max-w-[1248px] px-6 py-[50px]">
      <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left Guide Card Mockup + Callout Pins */}
        <div className="relative flex flex-col gap-5 sm:pr-[160px]">
          <div className="flex flex-col gap-[10px] rounded-[24px] border border-[#E3E8F4] bg-white p-[22px] shadow-[0_30px_60px_rgba(10,20,70,0.1)]">
            <div>
              <span
                className="inline-flex rounded-[6px] bg-[#1FB58F] px-[10px] py-[5px] text-[11px] font-extrabold uppercase tracking-[0.12em] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                GUIDE
              </span>
            </div>

            <div className="h-4 w-[82%] max-w-[324px] rounded-[4px] bg-[#0A1446]" />

            {/* Prerequisite chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span
                className="rounded-full bg-[#FFF1DA] px-[10px] py-[5px] text-[10.5px] font-extrabold text-[#8A5A00]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Needs: supported phone
              </span>
              <span
                className="rounded-full bg-[#FFF1DA] px-[10px] py-[5px] text-[10.5px] font-extrabold text-[#8A5A00]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Needs: Wi-Fi
              </span>
            </div>

            {/* Device selector mockup */}
            <div
              className="flex items-center justify-between rounded-[12px] border border-[#DCE2F0] px-3 pb-[10px] pt-3 text-[12.5px] font-bold text-[#5A6283]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              <span>Your phone: choose model</span>
              <span aria-hidden="true">▾</span>
            </div>

            {/* Steps 1 & 2 */}
            <ol className="flex flex-col gap-[10px] pt-1">
              {[0, 1].map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <span className="h-[30px] w-[30px] shrink-0 rounded-full bg-[#1FB58F]" />
                  <div className="flex flex-1 flex-col gap-1.5 py-0.5">
                    <div className="h-2 w-full rounded-[4px] bg-[#E3E8F4]" />
                    <div className="h-2 w-[78%] max-w-[219px] rounded-[4px] bg-[#E3E8F4]" />
                  </div>
                </li>
              ))}
            </ol>

            {/* Safety Warning Banner */}
            <div
              className="flex items-center gap-2 rounded-[12px] bg-[#FDECEF] px-3 pb-[10px] pt-3 text-[11.5px] font-extrabold text-[#7A1530]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              <Image
                src="/Images/footer-news-insights-guides/icons/guide-warning.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0"
              />
              <span>Never share your QR code</span>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-[10px] pt-0.5">
              <span className="h-[30px] w-[30px] shrink-0 rounded-full bg-[#1FB58F]" />
              <div className="flex flex-1 flex-col gap-1.5 py-0.5">
                <div className="h-2 w-full rounded-[4px] bg-[#E3E8F4]" />
                <div className="h-2 w-[78%] max-w-[219px] rounded-[4px] bg-[#E3E8F4]" />
              </div>
            </div>

            {/* Escalation Footer */}
            <div
              className="rounded-[12px] bg-[#EAF1FF] px-3 pb-[11px] pt-3 text-[11.5px] font-extrabold text-[#1B2A6B]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Still stuck? Contact Support →
            </div>
          </div>

          {/* Right Callout Pins on >= sm */}
          <div className="hidden sm:block">
            {calloutPins.map((pin) => (
              <div
                key={pin.num}
                className="absolute right-0 flex w-[200px] items-center gap-[10px]"
                style={{ top: pin.top }}
              >
                <span
                  aria-hidden="true"
                  className="h-[2px] w-[50px] shrink-0 bg-[#1FB58F]"
                />
                <span
                  className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#1FB58F] text-[12px] font-extrabold text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {pin.num}
                </span>
                <span
                  className="whitespace-pre-line text-[13px] font-bold leading-[1.25] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {pin.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Feature List */}
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-[9px]">
            <p className="flex items-center gap-3">
              <span
                className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                05
              </span>
              <span
                className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Inside a guide
              </span>
            </p>

            <h2
              className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Built to <span className="text-[#A3237D]">get you there</span>
            </h2>

            <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
              What every step-by-step guide will include.
            </p>
          </div>

          <ol className="flex flex-col gap-3">
            {guideFeatures.map((item, idx) => (
              <li
                key={item.title}
                className="flex items-start gap-[14px] rounded-[18px] border border-[#E6E1D6] bg-white p-4"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E0127C] text-[14px] font-extrabold text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {idx + 1}
                </span>
                <div className="flex flex-col gap-px pb-px">
                  <h3
                    className="text-[15px] font-extrabold leading-[1.3] text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-[21.6px] text-[#1E1B2E]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
