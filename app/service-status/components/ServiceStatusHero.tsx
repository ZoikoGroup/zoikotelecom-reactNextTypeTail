import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Info,
} from "lucide-react";

const pills = [
  { label: "Times shown in UK time", icon: CheckCircle2 },
  { label: "Live status feed not connected yet", icon: Info },
] as const;

const stages = [
  { title: "Investigating", sub: "Checking reports", color: "#f5a524" },
  { title: "Identified", sub: "Cause confirmed", color: "#e8197d" },
  { title: "Repair in progress", sub: "Work under way", color: "#7c3aed" },
  { title: "Monitoring", sub: "Watching after a fix", color: "#3b6cf0" },
  { title: "Resolved", sub: "Confirmed fixed", color: "#22c55e" },
] as const;

export default function ServiceStatusHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#0a0a26] bg-cover bg-center font-sans text-white"
      style={{ backgroundImage: "url('/Images/service/1.jpg')" }}
    >
      {/* Dark navy on the left fading into a lavender wash over the skyline */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#070720_0%,#0b0b2c_30%,rgba(38,32,110,0.78)_48%,rgba(118,98,215,0.55)_72%,rgba(150,132,236,0.42)_100%)]" />
      {/* Soft darkening at the bottom for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070720]/40 via-transparent to-transparent" />

      {/* Stacked below xl, absolutely positioned like the design from xl up */}
      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-12 px-6 py-14 sm:px-10 xl:block xl:h-[574px] xl:gap-0 xl:p-0">
        {/* Left content */}
        <div className="relative z-10 w-full xl:absolute xl:left-[6%] xl:top-1/2 xl:w-[40%] xl:-translate-y-1/2">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#7dd3fc]/80" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#7dd3fc]">
              Support
            </span>
          </div>

          <h1 className="text-[46px] font-bold leading-[1.08] tracking-tight sm:text-[56px] xl:text-[58px]">
            Service{" "}
            <span className="bg-gradient-to-r from-[#7dd3fc] to-[#5bb6f2] bg-clip-text text-transparent">
              Status
            </span>
          </h1>

          <p className="mt-5 max-w-[480px] text-[15px] leading-[1.6] text-slate-200/85">
            See published problems and planned work affecting Zoiko services —
            and what to do if your issue isn’t listed.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-gradient-to-r from-[#e8197d] to-[#d4147a] px-6 text-[14px] font-semibold text-white shadow-[0_8px_24px_rgba(232,25,125,0.4)] transition hover:brightness-110"
            >
              Check a service
              <ChevronRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#"
              className="inline-flex h-12 items-center rounded-[10px] border border-white/45 bg-white/5 px-6 text-[14px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Troubleshoot
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {pills.map((p) => {
              const Icon = p.icon;
              return (
                <span
                  key={p.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-2 text-[11px] font-medium text-white/80 backdrop-blur-md"
                >
                  <Icon className="h-3.5 w-3.5 text-white/60" />
                  {p.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Right visual */}
        <div className="relative z-10 mx-auto flex w-full max-w-[560px] flex-col gap-4 xl:contents">
          {/* Planned work chip */}
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-1.5 pl-1.5 pr-4 backdrop-blur-md xl:absolute xl:left-[44.8%] xl:top-[31%]">
            <span className="flex h-[26px] w-[26px] items-center justify-center rounded-lg bg-[#7c3aed]">
              <Calendar className="h-3.5 w-3.5 text-white" />
            </span>
            <span className="text-[12px] font-semibold">
              Planned work · times in UK time
            </span>
          </div>

          {/* Good to know card */}
          <div className="w-full max-w-[270px] rounded-2xl border border-white/20 bg-white/10 p-4 shadow-[0_16px_40px_rgba(20,10,60,0.3)] backdrop-blur-md xl:absolute xl:left-[47.3%] xl:top-[53%] xl:w-[270px]">
            <span className="block text-[8.5px] font-bold uppercase tracking-[0.18em] text-[#93b4ff]">
              Good to know
            </span>
            <span className="mt-1.5 block text-[15px] font-bold leading-tight">
              This isn’t a live line test
            </span>
            <span className="mt-1.5 block text-[11px] leading-snug text-white/60">
              No listed issue doesn’t mean your service is working.
            </span>
          </div>

          {/* Last checked card */}
          <div className="flex w-full max-w-[190px] items-center gap-3 rounded-2xl border border-white/25 bg-[#3b6cf0]/25 px-3.5 py-3 shadow-[0_16px_40px_rgba(20,10,60,0.3)] backdrop-blur-md xl:absolute xl:left-[57%] xl:top-[71%] xl:w-[182px]">
            <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg bg-[#3b6cf0]">
              <Clock className="h-4 w-4 text-white" />
            </span>
            <span className="flex flex-col">
              <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#93b4ff]">
                Last checked
              </span>
              <span className="mt-0.5 text-[13px] font-bold">— · UK time</span>
            </span>
          </div>

          {/* Incident panel */}
          <div className="w-full rounded-[20px] bg-white p-5 text-[#1a1440] shadow-[0_24px_60px_rgba(10,5,50,0.4)] xl:absolute xl:right-[2.5%] xl:top-[16%] xl:w-[326px]">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-bold">
                How an incident is updated
              </h3>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-500">
                Example
              </span>
            </div>

            <ul className="relative mt-5">
              <span className="absolute bottom-2 left-[7px] top-2 w-px border-l border-dashed border-slate-300" />
              {stages.map((s) => (
                <li
                  key={s.title}
                  className="relative flex items-start gap-3.5 pb-[30px] last:pb-0"
                >
                  <span
                    className="relative z-10 mt-[1px] h-4 w-4 shrink-0 rounded-full border-[3px] bg-white"
                    style={{ borderColor: s.color }}
                  />
                  <span className="flex flex-1 flex-col">
                    <span className="text-[12.5px] font-bold leading-tight">
                      {s.title}
                    </span>
                    <span className="mt-0.5 text-[10px] leading-tight text-slate-500">
                      {s.sub}
                    </span>
                  </span>
                  <span className="text-[11px] text-slate-400">—</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 border-t border-slate-200 pt-3 text-[9.5px] text-slate-500">
              No real incidents shown · live feed not connected
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
