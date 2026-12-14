/**
 * A decorative illustrative mockup (not a real screenshot) in the same
 * dark rounded-message-bubble style as the reference's agentic-commerce
 * graphic, reworded for Axpert's own subject — connecting hospital
 * systems — instead of copying Stripe's travel-booking example text.
 */
export function SystemConnectMockup() {
  return (
    <div className="flex h-full flex-col justify-center gap-4 p-8">
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl bg-[#F47920] px-5 py-4 font-mono text-sm leading-6 text-white">
          Sync patient records from our HMIS system.
        </div>
      </div>
      <div className="flex justify-start">
        <div className="max-w-[80%] rounded-2xl bg-white/10 px-5 py-4 font-mono text-sm leading-6 text-white/90">
          Connected to your HMIS through the Axpert connector.
        </div>
      </div>
      <div className="flex justify-start">
        <div className="max-w-[80%] rounded-2xl bg-white/10 px-5 py-4 font-mono text-sm leading-6 text-white/90">
          Ready to sync billing and lab records next.
        </div>
      </div>
    </div>
  );
}
