import { Rocket, Target, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CUSTOMER_STORIES } from "../resources/resourcesContent";
import { CalloutLink } from "./Buttons";
import { SectionFrame } from "./SectionFrame";

const STORY_ICONS: LucideIcon[] = [Rocket, TrendingUp, Target];
const SLIDE_MS = 4500;

export function CustomerStoriesSection() {
  const stories = CUSTOMER_STORIES.slice(0, 3);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const dirRef = useRef<1 | -1>(1);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  // Ping-pong autoplay: slides up through the stories, then back down.
  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => {
      setIndex((current) => {
        if (current >= stories.length - 1) dirRef.current = -1;
        else if (current <= 0) dirRef.current = 1;
        return current + dirRef.current;
      });
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [paused, reduce, stories.length]);

  useEffect(() => {
    const h = viewportRef.current?.clientHeight ?? 0;
    if (trackRef.current) {
      animate(trackRef.current, { y: -index * h }, { duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] });
    }
  }, [index, reduce]);

  return (
    <SectionFrame tone="dark" contentClassName="py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Customer stories</p>
          <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Real results, built on Axpert.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md text-lg leading-7">
            Enterprises across healthcare, workforce, and government run
            mission-critical operations on the platform.
          </p>
        </div>

        <div
          className="flex gap-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div ref={viewportRef} className="relative h-[19rem] flex-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md">
            <div aria-hidden="true" className="absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[#F47920]/20 blur-3xl" />
            <div ref={trackRef}>
              {stories.map((story, i) => {
                const Icon = STORY_ICONS[i % STORY_ICONS.length];
                return (
                  <article key={story.id} className="relative flex h-[19rem] flex-col justify-center p-8" aria-hidden={i !== index}>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-md">
                        <img src={story.logo} alt="" className="h-full w-full object-contain" />
                      </span>
                      <Icon className="h-5 w-5" style={{ color: story.color }} aria-hidden="true" />
                    </div>
                    <h3 className="text-foreground mt-4 text-xl leading-7 font-semibold">{story.title}</h3>
                    <div className="mt-5 flex items-end gap-6">
                      <div>
                        <p className="bg-gradient-to-r from-white to-[#FFB070] bg-clip-text pb-1 text-4xl leading-[1.15] font-bold text-transparent">{story.stats[0].value}</p>
                        <p className="text-muted-foreground text-xs">{story.stats[0].label}</p>
                      </div>
                      <div>
                        <p className="bg-gradient-to-r from-white to-[#FFB070] bg-clip-text pb-1 text-4xl leading-[1.15] font-bold text-transparent">{story.stats[1].value}</p>
                        <p className="text-muted-foreground text-xs">{story.stats[1].label}</p>
                      </div>
                    </div>
                    <div className="mt-5">
                      <CalloutLink href={story.href}>Read the story</CalloutLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3" role="tablist" aria-label="Customer stories">
            {stories.map((story, i) => (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show story ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`w-2 rounded-full transition-all duration-500 ${i === index ? "h-10 bg-[#F47920]" : "h-3 bg-white/30 hover:bg-white/60"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
