import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function IotSolutionsCta() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1A0F3D]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(230,0,126,0.35),transparent_50%),radial-gradient(ellipse_at_10%_100%,rgba(109,40,217,0.55),transparent_55%),linear-gradient(180deg,#1E1240_0%,#2A1150_100%)]"
      />
      <div className="relative mx-auto flex w-full max-w-[1300px] flex-col gap-8 px-4 py-16 sm:px-6 md:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-[640px]">
          <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px]">
            Tell us about <span className="text-[#FF4FB0]">your devices</span>
          </h2>
          <p className="mt-3 text-[14px] text-white/70">
            Start with the task you want to solve. An enquiry isn’t an order.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[300px]">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-1.5 rounded-[8px] bg-[#E6007E] px-6 text-[13.5px] font-bold text-white shadow-[0_10px_28px_-6px_rgba(230,0,126,0.6)] transition-colors hover:bg-[#C8006D]"
          >
            Discuss an IoT requirement
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </Link>
          <Link
            href="/fleet-asset-tracking"
            className="inline-flex h-12 items-center justify-center rounded-[8px] border border-white/60 px-6 text-[13.5px] font-bold text-white transition-colors hover:bg-white/10"
          >
            Fleet &amp; Asset Tracking
          </Link>
        </div>
      </div>
    </section>
  );
}
