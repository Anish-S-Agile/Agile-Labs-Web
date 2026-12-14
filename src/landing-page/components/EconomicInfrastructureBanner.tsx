import { useState } from "react";
import { FinisherHeaderBackground } from "./FinisherHeaderBackground";
import { SectionFrame } from "./SectionFrame";

const YOUTUBE_VIDEO_ID = "4W81CRmNmsI";

export function EconomicInfrastructureBanner() {
  const [playing, setPlaying] = useState(false);

  return (
    <SectionFrame>
      <div className="relative overflow-hidden rounded-lg px-6 py-20 text-white sm:px-10 sm:py-28">
        <FinisherHeaderBackground instanceClassName="finisher-watch-now" />

        <div className="relative flex flex-col items-start gap-6 sm:max-w-md sm:pr-6 lg:max-w-lg">
          <blockquote className="max-w-xl">
            <p className="text-xl leading-snug font-normal italic sm:text-2xl lg:text-3xl">
              &ldquo;Twenty-seven years in, our standard hasn&rsquo;t changed:
              build for the institutions that can&rsquo;t afford to get it
              wrong, and never let convenience compromise reliability.&rdquo;
            </p>
            <footer className="mt-5 text-sm font-semibold text-white/85">
              Sabarish, CTO, Agile Labs
            </footer>
          </blockquote>
        </div>

        <div className="relative mt-10 aspect-video w-full overflow-hidden bg-black sm:absolute sm:inset-y-0 sm:right-0 sm:mt-0 sm:aspect-auto sm:w-[420px] lg:w-[520px]">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1`}
              title="Product video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play video"
              className="group absolute inset-0 h-full w-full cursor-pointer"
            >
              <img
                src={`https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/maxresdefault.jpg`}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`;
                }}
                alt="Video thumbnail"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          )}
        </div>
      </div>
    </SectionFrame>
  );
}
