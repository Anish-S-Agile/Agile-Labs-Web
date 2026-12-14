import { FinisherHeaderBackground } from "../components/FinisherHeaderBackground";
import { SectionFrame } from "../components/SectionFrame";

export function CareersMissionBanner() {
  return (
    <SectionFrame>
      <div className="relative overflow-hidden rounded-lg px-6 py-20 text-white sm:px-12 sm:py-28">
        <FinisherHeaderBackground
          instanceClassName="finisher-careers-mission"
          colors={{ background: "#0A0E27", particles: ["#F47920", "#C85C0A"] }}
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#F9A66C] uppercase">
            Why now
          </p>
          <h2 className="mt-4 text-3xl leading-tight font-normal sm:text-4xl lg:text-5xl">
            Enterprise software is being rebuilt. We&rsquo;d rather lead that
            than watch it happen.
          </h2>
          <p className="mt-6 text-base leading-7 text-white/80 sm:text-lg">
            Governments, hospitals, and banks are under pressure to modernise
            faster than their engineering teams can hire. That gap is the
            reason Axpert exists — and the reason there's real, high-leverage
            work here for people who want to close it.
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
