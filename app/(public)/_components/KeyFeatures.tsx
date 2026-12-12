"use client";

import { useState } from "react";
import { type Feature, KEY_FEATURES, KEY_FEATURES_INTRO } from "../_config/sections";
import { FeatureCard } from "./FeatureCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * Figma Key Features 1:10748, repeated as 1:11376 before Testimonials (rendered twice, as in Figma).
 * Pager arrows/dots rotate card order; all three cards stay visible as in Figma.
 */
export function KeyFeatures({ id = "features" }: { id?: string }) {
  const [offset, setOffset] = useState(0);
  const count = KEY_FEATURES.length;
  const ordered = KEY_FEATURES.map((_, i) => KEY_FEATURES[(i + offset) % count]).filter(
    (feature): feature is Feature => Boolean(feature),
  );

  return (
    <section id={id} className="relative overflow-hidden">
      {/* Figma BG 1:10749: two 600px ellipses at 15% opacity, blur 200 —
          left edge centred ~614px down, right edge at the top (centre ~300px).
          The divs are centred on those points; opacity-30 brings the shared
          .flare gradient (55% peak) down to Figma's ~15%. */}
      <div
        aria-hidden="true"
        className="flare pointer-events-none absolute top-1/3 -left-80 h-160 w-160 opacity-30"
      />
      <div
        aria-hidden="true"
        className="flare pointer-events-none absolute -top-5 -right-80 h-160 w-160 opacity-30"
      />
      <div className="container-x relative py-24 lg:pt-21.25 lg:pb-68.75">
        <SectionHeading
          eyebrow={KEY_FEATURES_INTRO.eyebrow}
          title={
            <>
              {KEY_FEATURES_INTRO.titleBefore}{" "}
              <span className="text-primary-light">{KEY_FEATURES_INTRO.titleAccent}</span>
            </>
          }
          description={KEY_FEATURES_INTRO.description}
        />

        <Reveal delayMs={100}>
          <ul key={offset} className="mt-14 grid gap-6 md:grid-cols-3">
            {ordered.map((feature) => (
              <li key={feature.title}>
                <FeatureCard feature={feature} />
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              aria-label="Previous features"
              onClick={() => setOffset((value) => (value + count - 1) % count)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 text-foreground transition hover:border-primary hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
            >
              ‹
            </button>
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Feature pages">
              {KEY_FEATURES.map((feature, index) => (
                <button
                  key={feature.title}
                  type="button"
                  role="tab"
                  aria-selected={index === offset}
                  aria-label={`Show starting with ${feature.title}`}
                  onClick={() => setOffset(index)}
                  className={`h-1.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-primary ${
                    index === offset
                      ? "w-9 bg-primary"
                      : "w-4 bg-foreground/30 hover:bg-foreground/60"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next features"
              onClick={() => setOffset((value) => (value + 1) % count)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 text-foreground transition hover:border-primary hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
            >
              ›
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
