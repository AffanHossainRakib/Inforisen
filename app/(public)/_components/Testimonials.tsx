"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { TESTIMONIALS, TESTIMONIALS_SECTION } from "../_config/feedback";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function Stars() {
  return (
    <span
      role="img"
      className="relative inline-flex gap-1 rounded-lg bg-[#1a1a1a] px-2.5 py-2 text-white"
      aria-label="Rated 5 out of 5 stars"
    >
      {["1", "2", "3", "4", "5"].map((key) => (
        <svg
          key={key}
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
        >
          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
        </svg>
      ))}
    </span>
  );
}

/** Figma Client Feedback 1:11445 — scroll-snap carousel with synced progress bar. */
export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  // Figma's framed state shows the progress fill at 480/1400 = 34% with the
  // knob at its end; the real scroll fraction there is ~5% (8-item track),
  // so the initial 34% is held until the first genuine scroll settles it.
  const [progress, setProgress] = useState(0.343);
  const skipFirstScrollRef = useRef(true);

  const onScroll = useCallback(() => {
    if (skipFirstScrollRef.current) {
      skipFirstScrollRef.current = false;
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
  }, []);

  // Clicking a progress tick ("cut" in the line) — or anywhere on the line —
  // jumps the carousel to that exact fraction. The track has no scroll-snap,
  // so jumps land where clicked instead of being pulled to a card centre.
  const scrollToFraction = useCallback((fraction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    track.scrollTo({ left: fraction * max, behavior: "smooth" });
  }, []);

  // Figma's framed state (1:11445) centres the gap between cards 2 and 3,
  // with the outer cards cut off and faded at the frame edges.
  useEffect(() => {
    const track = trackRef.current;
    const second = track?.children[1] as HTMLElement | undefined;
    if (!track || !second) return;
    track.scrollTo({
      left: second.offsetLeft + second.clientWidth + 12 - track.clientWidth / 2,
      behavior: "instant" as ScrollBehavior,
    });
  }, []);

  return (
    <section id="testimonials" className="relative overflow-hidden">
      <div className="pt-24 pb-10 lg:pt-4 lg:pb-8.5">
        <div className="container-x">
          <SectionHeading
            eyebrow={TESTIMONIALS_SECTION.eyebrow}
            title={
              <>
                {TESTIMONIALS_SECTION.titleLine1}
                <br />
                <span className="text-primary-light">{TESTIMONIALS_SECTION.titleLine2}</span>
              </>
            }
            description={TESTIMONIALS_SECTION.description}
          />
        </div>
      </div>

      <Reveal>
        <div
          role="region"
          ref={trackRef}
          onScroll={onScroll}
          aria-label="Client testimonials carousel"
          className="flex gap-6 overflow-x-auto scroll-smooth px-6 pb-4 mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] scrollbar-none [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-primary"
        >
          {TESTIMONIALS.map((item) => (
            <figure key={item.id} className="w-[85vw] max-w-127.5 shrink-0 snap-center">
              {/* Figma Card 1:11467: #1a1a1a fading out by 81%, 1px pale-yellow → clear → orange
                  border, 20px radius, grey speech tip below. */}
              <blockquote
                className="card-noise relative rounded-[20px] border border-transparent px-10 pt-12 pb-10 [--tcard:#1a1a1a] light:[--tcard:var(--panel)] after:absolute after:top-full after:left-5 after:h-5.75 after:w-9.5 after:bg-[#8c8c8c]/25 after:[clip-path:polygon(0_0,100%_0,50%_100%)]"
                style={{
                  background:
                    "linear-gradient(to bottom, var(--tcard), transparent 81%) padding-box, linear-gradient(var(--background), var(--background)) padding-box, linear-gradient(to bottom, #fdf5a6, transparent 50%, #ff8a3d) border-box",
                }}
              >
                <Stars />
                <p className="relative mt-6 min-h-21 text-sm leading-5.25 text-muted">
                  {item.quote}
                </p>
              </blockquote>
              <figcaption className="mt-8.75 flex items-center gap-3.5 pl-2">
                <Image
                  src={item.avatarSrc}
                  alt=""
                  width={70}
                  height={70}
                  className="h-17.5 w-17.5 shrink-0 rounded-full border-2 border-primary-light object-cover grayscale"
                />
                <span className="text-left">
                  <span className="block text-base font-semibold text-primary-light">
                    {item.name}
                  </span>
                  <span className="block text-sm text-muted">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Figma progress bar 1:11573 (no arrow buttons in the frame): 1400x10
            track #8C8C8C/25 r60, gradient fill green→orange→cream, five tick
            lines; the line is a slider — clicking anywhere (cuts included)
            jumps there, arrow keys step 5% — 20px black knob with 4px
            orange→purple gradient stroke. */}
        <div className="container-x mt-6 pb-24">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Testimonials progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            aria-valuetext={`${Math.round(progress * 100)}% through testimonials`}
            className="relative h-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const fraction = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
              scrollToFraction(fraction);
            }}
            onKeyDown={(event) => {
              const track = trackRef.current;
              if (!track) return;
              const max = track.scrollWidth - track.clientWidth;
              const current = max > 0 ? track.scrollLeft / max : 0;
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                scrollToFraction(Math.min(1, current + 0.05));
              } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                scrollToFraction(Math.max(0, current - 0.05));
              } else if (event.key === "Home") {
                event.preventDefault();
                scrollToFraction(0);
              } else if (event.key === "End") {
                event.preventDefault();
                scrollToFraction(1);
              }
            }}
          >
            <div className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-[#8c8c8c]/25">
              <div
                className="absolute inset-y-px left-0 rounded-full bg-linear-to-r from-[#4bf2b7] via-primary-light to-[#fdf5a6] transition-[width] duration-150"
                style={{ width: `max(12px, ${Math.round(progress * 100)}%)` }}
              />
            </div>
            {["17.14%", "34.29%", "51.5%", "68.64%", "85.79%"].map((tick) => (
              <span
                key={tick}
                className="pointer-events-none absolute top-1/2 h-4.5 w-px -translate-y-1/2 bg-[#f1f1f1]"
                style={{ left: tick }}
              />
            ))}
            <div
              className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-4 border-transparent bg-[linear-gradient(#000,#000)_padding-box,linear-gradient(135deg,#ff7700,#7f60f9)_border-box] shadow-sm transition-[left] duration-150"
              style={{ left: `calc(${Math.round(progress * 100)}% - 10px)` }}
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
