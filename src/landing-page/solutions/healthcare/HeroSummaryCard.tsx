import { useEffect, useState } from "react";

/**
 * Placeholder hero graphic (front, overlapping card) — a generic discharge
 * approval summary mock in the same rhythm as the reference's checkout card
 * (line items, a couple of detail rows, a total, a primary button). Content
 * is intentionally generic/illustrative, not real patient data.
 *
 * Timed to arrive after the assistant card's reply finishes "typing" (see
 * HeroAssistantCard's STAGE_DELAYS_MS — the user's question is typed into
 * the input bar first, which pushes the whole sequence later), then
 * reveals its own rows in sequence so it reads as a generated answer
 * rather than a static card.
 */
const STAGE_DELAYS_MS = [0, 3454, 3754, 3954, 4154, 4354, 4554];

export function HeroSummaryCard() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = STAGE_DELAYS_MS.map((delay, i) => setTimeout(() => setStage(i), delay));
    return () => timers.forEach(clearTimeout);
  }, []);

  const rowClass = (visible: boolean) =>
    `transition-all duration-300 ${visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`;

  return (
    <div
      className={`flex h-full flex-col gap-4 rounded-xl border border-[#E3E8F0] bg-white p-5 shadow-[0px_24px_48px_-16px_rgba(10,14,39,0.25)] transition-all duration-500 ${
        stage >= 1 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <div className={`flex items-center gap-2 ${rowClass(stage >= 1)}`}>
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F47920] text-[10px] font-bold text-white">
          D
        </span>
        <p className="text-sm font-semibold text-[#0A0E27]">Discharge approval</p>
      </div>

      <div className="flex flex-col gap-3">
        <div className={`flex items-center justify-between ${rowClass(stage >= 2)}`}>
          <div>
            <p className="text-sm font-medium text-[#0A0E27]">Room 214</p>
            <p className="text-xs text-[#425466]">General Ward · Ready for discharge</p>
          </div>
          <p className="text-sm font-medium text-[#0A0E27]">Approved</p>
        </div>
        <div className={`flex items-center justify-between ${rowClass(stage >= 3)}`}>
          <div>
            <p className="text-sm font-medium text-[#0A0E27]">Room 310</p>
            <p className="text-xs text-[#425466]">ICU · Awaiting transfer</p>
          </div>
          <p className="text-sm font-medium text-[#0A0E27]">Pending</p>
        </div>
      </div>

      <div className={`rounded-lg border border-[#E3E8F0] px-3 py-2.5 ${rowClass(stage >= 4)}`}>
        <p className="text-xs font-medium text-[#0A0E27]">Reviewing physician: Dr. Mehta</p>
      </div>

      <div className={`border-t border-[#E3E8F0] pt-3 ${rowClass(stage >= 5)}`}>
        <div className="flex items-center justify-between text-sm">
          <p className="text-[#425466]">Patients ready</p>
          <p className="font-semibold text-[#0A0E27]">2</p>
        </div>
      </div>

      <button
        type="button"
        className={`mt-1 rounded-lg border border-white/70 bg-gradient-to-b from-[#93C5FD]/70 via-[#93C5FD]/45 to-[#93C5FD]/30 py-2.5 text-sm font-semibold text-[#0A0E27] backdrop-blur-md backdrop-saturate-150 ${rowClass(stage >= 6)}`}
        style={{
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -6px 10px -4px rgba(10,14,39,0.10), 0 8px 20px -8px rgba(37,99,235,0.35)",
        }}
      >
        Approve discharge
      </button>
    </div>
  );
}
