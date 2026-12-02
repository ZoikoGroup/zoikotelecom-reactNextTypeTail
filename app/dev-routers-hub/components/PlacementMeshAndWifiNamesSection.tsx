import { Check } from "lucide-react";

const points = [
  "Place the router centrally, raised and in the open",
  "Keep it away from thick walls, metal and appliances",
  "Mesh works best with good backhaul — wired where possible",
  "Your devices also need to support newer Wi-Fi to benefit",
] as const;

const legend = [
  { label: "Router", color: "bg-[#3b6cf0]" },
  { label: "Mesh node", color: "bg-[#7c3aed]" },
  { label: "Obstacle", color: "bg-[#f5b04c]" },
] as const;

const standards = [
  { title: "Wi-Fi 5", desc: "Older but common standard" },
  { title: "Wi-Fi 6", desc: "Better with many devices" },
  { title: "Wi-Fi 6E", desc: "Adds the 6 GHz band" },
  { title: "Wi-Fi 7", desc: "Newest — needs supporting devices" },
] as const;

export default function PlacementMeshAndWifiNamesSection() {
  return (
    <section className="w-full bg-white font-sans text-[#1a1440]">
      <div className="mx-auto w-full max-w-[1100px] px-6 py-12 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          {/* Left content */}
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[26px] font-light italic leading-none text-pink-300">
                03
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#5B2FB8]">
                Home Wi-Fi
              </span>
            </div>

            <h2 className="mt-4 text-[36px] font-bold leading-[1.15] tracking-tight text-[#14123a] sm:text-[42px]">
              Placement, mesh
              <br />
              <span className="text-[#A3237D]">&amp; Wi-Fi names</span>
            </h2>

            <p className="mt-3 text-[16px] text-slate-600">
              Your Wi-Fi link isn’t the same as your line speed.
            </p>

            <ul className="mt-6 space-y-3.5">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-[14.5px] leading-snug text-slate-700"
                >
                  <Check
                    className="mt-[2px] h-4 w-4 shrink-0 text-[#e8197d]"
                    strokeWidth={2.5}
                  />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Right floor-plan card */}
          <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_10px_40px_rgba(30,20,80,0.08)] sm:p-5">
            <div className="relative aspect-[1.78/1] w-full overflow-hidden rounded-md border-2 border-slate-300 bg-[#fafafa]">
              {/* Walls */}
              <span className="absolute left-[40%] top-0 h-[34%] w-[3px] bg-slate-400/70" />
              <span className="absolute left-0 top-[41%] h-[3px] w-[26%] bg-slate-400/70" />
              <span className="absolute left-[40%] top-[41%] h-[3px] w-[8%] bg-slate-400/70" />
              <span className="absolute right-0 top-[41%] h-[3px] w-[20%] bg-slate-400/70" />
              <span className="absolute left-[40%] top-[62%] h-[38%] w-[3px] bg-slate-400/70" />
              <span className="absolute left-[40%] top-[62%] h-[3px] w-[8%] bg-slate-400/70" />

              {/* Avoid cupboards */}
              <div className="absolute left-[4%] top-[10%] flex items-center gap-1.5">
                <span className="h-3 w-5 rounded-sm bg-slate-300" />
                <span className="text-[9px] italic text-slate-500">
                  Avoid: cupboards
                </span>
              </div>

              {/* Mesh node */}
              <div className="absolute right-[3%] top-[8%] flex h-[34%] w-[24%] items-center justify-center rounded-full bg-violet-300/30">
                <div className="flex h-[66%] w-[66%] items-center justify-center rounded-full bg-violet-400/40">
                  <div className="flex flex-col items-center">
                    <span className="h-3 w-4 rounded-[4px] bg-[#7c3aed]" />
                    <span className="mt-2 whitespace-nowrap text-[9px] font-bold text-[#1a1440]">
                      Mesh node
                    </span>
                  </div>
                </div>
              </div>

              {/* Fridge */}
              <div className="absolute right-[26%] top-[20%] flex h-[14%] w-[13%] items-center justify-center rounded-[3px] border border-red-300 bg-red-100/80">
                <span className="text-[9px] font-semibold text-red-500">
                  Fridge
                </span>
              </div>

              {/* Thick wall */}
              <div className="absolute left-[5%] top-[58%] flex h-[14%] w-[15%] items-center justify-center rounded-[3px] border border-amber-300 bg-amber-100/80">
                <span className="text-[9px] font-semibold text-amber-700">
                  Thick wall
                </span>
              </div>

              {/* Router coverage */}
              <div className="absolute left-[37%] top-[44%] flex aspect-square h-[85%] -translate-y-0 items-center justify-center rounded-full bg-blue-300/20">
                <div className="flex aspect-square h-[72%] items-center justify-center rounded-full bg-blue-300/30">
                  <div className="flex aspect-square h-[55%] items-center justify-center rounded-full bg-blue-400/30">
                    <span className="h-3.5 w-6 rounded-[5px] bg-[#3b6cf0]" />
                  </div>
                </div>
              </div>
              <span className="absolute left-[42%] top-[68%] whitespace-nowrap text-[9px] font-bold text-[#1a1440]">
                Router — central, raised
              </span>
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-5">
              {legend.map((l) => (
                <span
                  key={l.label}
                  className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-700"
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${l.color}`} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Wi-Fi standards */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((s) => (
            <a
              key={s.title}
              href="#"
              className="rounded-lg bg-[#f4f1fb] px-4 py-4 transition hover:bg-[#ece7f8]"
            >
              <span className="block text-[14.5px] font-bold text-[#14123a]">
                {s.title}
              </span>
              <span className="mt-1 block text-[11.5px] text-slate-500">
                {s.desc}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
