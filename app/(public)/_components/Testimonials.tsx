"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { TESTIMONIALS, TESTIMONIALS_SECTION } from "../_config/feedback";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function Stars() {
  return (
    <span
      role="img"
      className="inline-flex gap-1 rounded-md bg-[#1a1a1a] px-2.5 py-2 text-white"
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
  const [progress, setProgress] = useState(0);

  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
  }, []);

  const scrollByCard = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * 534, behavior: "smooth" });
  }, []);

  return (
    <section id="testimonials" className="relative overflow-hidden">
      <div className="pt-24 pb-10 lg:pt-4 lg:pb-[34px]">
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
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-4 mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] scrollbar-width:none [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-primary"
        >
          {TESTIMONIALS.map((item) => (
            <figure key={item.id} className="w-[85vw] max-w-127.5 shrink-0 snap-center">
              {/* Figma Card 1:11467: #1a1a1a fading out by 81%, 1px pale-yellow → clear → orange
                  border, 20px radius, grey speech tip below. */}
              <blockquote
                className="relative rounded-[20px] border border-transparent px-10 pt-12 pb-10 [--tcard:#1a1a1a] light:[--tcard:var(--panel)] after:absolute after:top-full after:left-5 after:h-5.75 after:w-9.5 after:bg-[#8c8c8c]/25 after:[clip-path:polygon(0_0,100%_0,50%_100%)]"
                style={{
                  background:
                    "linear-gradient(to bottom, var(--tcard), transparent 81%) padding-box, linear-gradient(var(--background), var(--background)) padding-box, linear-gradient(to bottom, #fdf5a6, transparent 50%, #ff8a3d) border-box",
                }}
              >
                <Stars />
                <p className="mt-6 min-h-21 text-sm leading-5.25 text-muted">{item.quote}</p>
              </blockquote>
              <figcaption className="mt-8.75 flex items-center gap-3.5 pl-2">
                <Image
                  src={item.avatarSrc}
                  alt=""
                  width={70}
                  height={70}
                  className="h-17.5 w-17.5 shrink-0 rounded-full border-2 border-primary-light object-cover"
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

        <div className="container-x mt-6 flex items-center gap-5 pb-24">
          <button
            type="button"
            aria-label="Previous testimonials"
            onClick={() => scrollByCard(-1)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-foreground transition hover:border-primary hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
          >
            ‹
          </button>
          {/* Figma progress bar 1:11573: grey track, green→orange→cream fill up to a black knob. */}
          <div aria-hidden="true" className="relative h-2.5 flex-1 rounded-full bg-[#8c8c8c]/40">
            <div
              className="absolute inset-y-px left-0 rounded-full bg-linear-to-r from-[#4bf2b7] via-primary-light to-[#fdf5a6] transition-[width] duration-150"
              style={{ width: `max(12px, ${Math.round(progress * 100)}%)` }}
            />
            <div
              className="absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-primary-light bg-black shadow-sm transition-[left] duration-150"
              style={{ left: `calc(${Math.round(progress * 100)}% - 10px)` }}
            />
          </div>
          <button
            type="button"
            aria-label="Next testimonials"
            onClick={() => scrollByCard(1)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-foreground transition hover:border-primary hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
          >
            ›
          </button>
        </div>
      </Reveal>
    </section>
  );
}
