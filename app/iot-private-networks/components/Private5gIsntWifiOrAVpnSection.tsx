const sectionContent = {
  id: "compare-private-5g",
  step: "01",
  eyebrow: "COMPARE",
  headingPrefix: "Private 5G isn’t ",
  headingAccent: "Wi-Fi or a VPN",
  description:
    "Each works differently. Comparing them doesn’t decide suitability on its own.",
} as const;

interface ConnectivityComparisonCard {
  id: "private-lte-5g" | "wifi-wired" | "vpn-network-slice";
  eyebrow: string;
  title: string;
  description: string;
  cardBorderClass: string;
  eyebrowClass: string;
  illustration: React.ReactNode;
}

function PrivateCellularIllustration() {
  return (
    <svg
      viewBox="0 0 64 56"
      className="h-11 w-13 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="private5gPhoneGrad"
          x1="28"
          y1="6"
          x2="48"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#e1187d" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      {/* Base shadow */}
      <ellipse cx="32" cy="50" rx="22" ry="3.5" fill="#e9ecf5" />
      {/* Phone body */}
      <rect x="26" y="5" width="22" height="41" rx="4" fill="#141836" />
      <rect
        x="28"
        y="7.5"
        width="18"
        height="36"
        rx="2.5"
        fill="url(#private5gPhoneGrad)"
      />
      {/* SIM card badge */}
      <path
        d="M12 24.5C12 23.1193 13.1193 22 14.5 22H25.5L29 25.5V43.5C29 44.8807 27.8807 46 26.5 46H14.5C13.1193 46 12 44.8807 12 43.5V24.5Z"
        fill="#ffb732"
      />
      <rect x="16" y="29" width="8" height="2" rx="1" fill="#fff3d6" />
      <rect x="16" y="33.5" width="6" height="2" rx="1" fill="#fff3d6" />
      <rect x="16" y="38" width="8" height="2" rx="1" fill="#fff3d6" />
    </svg>
  );
}

function WifiRouterIllustration() {
  return (
    <svg
      viewBox="0 0 64 56"
      className="h-11 w-13 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="wifiRouterGrad"
          x1="10"
          y1="32"
          x2="54"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#2f6df6" />
        </linearGradient>
      </defs>
      {/* Base shadow */}
      <ellipse cx="32" cy="50" rx="23" ry="3.5" fill="#e9ecf5" />
      {/* Wireless signal arcs */}
      <path
        d="M23 14.5C28.2 10.2 35.8 10.2 41 14.5"
        stroke="#ffb732"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M26 19.5C29.6 16.5 34.4 16.5 38 19.5"
        stroke="#ffb732"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M29 24.5C30.8 23 33.2 23 35 24.5"
        stroke="#ffb732"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Antenna stem */}
      <rect x="30.75" y="27" width="2.5" height="6" rx="1.25" fill="#6366f1" />
      {/* Router chassis */}
      <rect
        x="10"
        y="32"
        width="44"
        height="13"
        rx="4"
        fill="url(#wifiRouterGrad)"
      />
      {/* Status LEDs */}
      <circle cx="17.5" cy="38.5" r="1.5" fill="#a3e635" />
      <circle cx="22.5" cy="38.5" r="1.5" fill="#ffffff" fillOpacity="0.85" />
    </svg>
  );
}

function VpnGlobeIllustration() {
  return (
    <svg
      viewBox="0 0 64 56"
      className="h-11 w-13 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="vpnGlobeGrad"
          x1="18"
          y1="14"
          x2="46"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#3b72f6" />
          <stop offset="100%" stopColor="#14235c" />
        </linearGradient>
      </defs>
      {/* Base shadow */}
      <ellipse cx="32" cy="50" rx="21" ry="3.5" fill="#e9ecf5" />
      {/* Globe sphere */}
      <circle cx="32" cy="29" r="14.5" fill="url(#vpnGlobeGrad)" />
      {/* Latitude & longitude grid lines */}
      <ellipse
        cx="32"
        cy="29"
        rx="6.5"
        ry="14.2"
        stroke="#93c5fd"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <line
        x1="17.8"
        y1="29"
        x2="46.2"
        y2="29"
        stroke="#93c5fd"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      {/* Dashed tunnel arc & endpoints */}
      <path
        d="M11 16C21 7.5 43 7.5 53 16"
        stroke="#ffb732"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="2.5 3.5"
      />
      <circle cx="11" cy="16" r="2.75" fill="#ff9f1c" />
      <circle cx="53" cy="16" r="2.75" fill="#ff9f1c" />
    </svg>
  );
}

const comparisonCards: readonly ConnectivityComparisonCard[] = [
  {
    id: "private-lte-5g",
    eyebrow: "PRIVATE LTE / 5G",
    title: "Your own cellular network",
    description:
      "Licensed spectrum, SIM identities, radio access and a cellular core — scoped to your site.",
    cardBorderClass: "border-[#f3a8cc] border-t-[3px] border-t-[#e1187d]",
    eyebrowClass: "text-[#e1187d]",
    illustration: <PrivateCellularIllustration />,
  },
  {
    id: "wifi-wired",
    eyebrow: "WI-FI / WIRED",
    title: "Local access",
    description:
      "Different radio or cabled access, with different responsibilities on site.",
    cardBorderClass: "border-[#c4b5fd] border-t-[3px] border-t-[#7c3aed]",
    eyebrowClass: "text-[#7c3aed]",
    illustration: <WifiRouterIllustration />,
  },
  {
    id: "vpn-network-slice",
    eyebrow: "VPN / NETWORK SLICE",
    title: "Logical connectivity",
    description:
      "Separation over existing networks or provider mechanisms — not the same thing.",
    cardBorderClass: "border-[#93c5fd] border-t-[3px] border-t-[#2f6df6]",
    eyebrowClass: "text-[#2f6df6]",
    illustration: <VpnGlobeIllustration />,
  },
] as const;

export default function Private5gIsntWifiOrAVpnSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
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

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Three-column comparison cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {comparisonCards.map((card) => (
            <article
              key={card.id}
              className={`flex flex-col justify-between rounded-3xl border bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-7 ${card.cardBorderClass}`}
            >
              {/* Top illustration + category eyebrow */}
              <div className="flex items-center gap-4">
                {card.illustration}
                <p
                  className={`text-[10px] font-extrabold uppercase tracking-[0.12em] ${card.eyebrowClass}`}
                >
                  {card.eyebrow}
                </p>
              </div>

              {/* Card title & description */}
              <div className="mt-5">
                <h3 className="text-[15.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1.5 text-[11.5px] leading-[1.55] text-[#4b5563]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
