import { useEffect, useState } from "react";

/**
 * Placeholder hero graphic (back card) — a generic "assistant" chat mock,
 * standing in for a real product screenshot until one is provided. Content
 * is intentionally generic/illustrative, not a real conversation or data.
 *
 * Plays a one-shot WhatsApp-style reveal on mount: the question is typed
 * into the input bar character-by-character, then "sent" into a bubble, a
 * typing indicator holds briefly, and the reply and the two room cards
 * appear in sequence — so the graphic reads as someone actually composing
 * and sending the prompt rather than a static screenshot.
 */
const QUESTION = "Show me today's discharge-ready patients.";
const TYPE_INTERVAL_MS = 28;

// Stage 1 (question sent) waits for the typed text plus a short pause,
// so the "send" always lands just after the last character appears.
const SEND_DELAY_MS = QUESTION.length * TYPE_INTERVAL_MS + 350;
const STAGE_DELAYS_MS = [
  0,
  SEND_DELAY_MS,
  SEND_DELAY_MS + 800,
  SEND_DELAY_MS + 1900,
  SEND_DELAY_MS + 2250,
  SEND_DELAY_MS + 2550,
];

export function HeroAssistantCard() {
  const [stage, setStage] = useState(0);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const timers = STAGE_DELAYS_MS.map((delay, i) => setTimeout(() => setStage(i), delay));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    let i = 0;
    const typeTimer = setInterval(() => {
      i += 1;
      setTypedText(QUESTION.slice(0, i));
      if (i >= QUESTION.length) clearInterval(typeTimer);
    }, TYPE_INTERVAL_MS);
    return () => clearInterval(typeTimer);
  }, []);

  return (
    <div className="flex h-full flex-col rounded-xl border border-[#E3E8F0] bg-white p-5 shadow-[0px_20px_40px_-16px_rgba(10,14,39,0.18)]">
      <p className="text-sm font-semibold text-[#0A0E27]">Axpert Assistant</p>

      <div className="mt-5 flex flex-1 flex-col gap-3">
        <div
          className={`flex justify-end transition-all duration-500 ${
            stage >= 1 ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
          }`}
        >
          <div className="max-w-[75%] rounded-2xl bg-[#93C5FD]/40 px-4 py-2.5 text-sm leading-5 text-[#0A0E27]">
            Show me today's discharge-ready patients.
          </div>
        </div>

        <div
          className={`flex justify-start transition-opacity duration-300 ${
            stage >= 2 ? "opacity-100" : "opacity-0"
          }`}
        >
          {stage < 3 ? (
            <div className="flex items-center gap-1 rounded-2xl bg-[#F6F9FC] px-4 py-3">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0A0E27]/40 [animation-delay:0ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0A0E27]/40 [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0A0E27]/40 [animation-delay:300ms]" />
            </div>
          ) : (
            <div className="max-w-[80%] rounded-2xl bg-[#F6F9FC] px-4 py-2.5 text-sm leading-5 text-[#0A0E27] duration-300 animate-in fade-in slide-in-from-bottom-1">
              3 patients are ready for discharge. Here are the top ones:
            </div>
          )}
        </div>

        <div className="mt-1 grid grid-cols-2 gap-3">
          <div
            className={`rounded-lg border border-[#E3E8F0] p-3 transition-all duration-300 ${
              stage >= 4 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <p className="text-xs font-semibold text-[#0A0E27]">Room 214</p>
            <p className="mt-1 text-xs text-[#425466]">General Ward</p>
          </div>
          <div
            className={`rounded-lg border border-[#E3E8F0] p-3 transition-all duration-300 ${
              stage >= 5 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <p className="text-xs font-semibold text-[#0A0E27]">Room 310</p>
            <p className="mt-1 text-xs text-[#425466]">ICU</p>
          </div>
        </div>
      </div>

      <div
        className="mt-4 flex items-center rounded-full border border-white/80 bg-gradient-to-b from-white/90 via-white/60 to-white/40 px-4 py-2.5 text-sm backdrop-blur-md backdrop-saturate-150"
        style={{
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -6px 10px -4px rgba(10,14,39,0.06), 0 8px 20px -8px rgba(10,14,39,0.18)",
        }}
      >
        {stage < 1 ? (
          <>
            <span className="text-[#0A0E27]">{typedText}</span>
            {typedText.length < QUESTION.length && (
              <span className="ml-0.5 inline-block h-4 w-[1.5px] animate-pulse bg-[#0A0E27]/70" />
            )}
          </>
        ) : (
          <span className="text-[#0A0E27]/60">Ask Axpert Assistant…</span>
        )}
      </div>
    </div>
  );
}
