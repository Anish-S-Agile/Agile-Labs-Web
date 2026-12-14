import { SectionFrame } from "../components/SectionFrame";

/**
 * No card chrome around the video on purpose — it sits directly on the
 * section's own background rather than inside a bordered/shadowed panel.
 * The bottom fade is a separate absolutely-positioned gradient overlay
 * (matching the reference markup's own `bleedGradient` div), sized to
 * dissolve the video into the section's own background color rather than
 * just fading to a nested card's background.
 */
export function RevOpsDashboardSection() {
  return (
    <SectionFrame className="bg-[#F6F9FC]">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold text-[#0A0E27] sm:text-4xl">
          Manage rev ops end-to-end from one dashboard
        </h2>
        <p className="mt-4 text-base leading-6 text-[#0A0E27]/70 sm:text-lg">
          Run finance operations, gather insights, and track performance on
          one customisable interface.
        </p>
      </div>

      <div
        className="relative mt-16 overflow-hidden"
        style={{ aspectRatio: "1080 / 685" }}
      >
        <video
          src="/assets/video/rev-ops-dashboard.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#F6F9FC]"
        />
      </div>
    </SectionFrame>
  );
}
