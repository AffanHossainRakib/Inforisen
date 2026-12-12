"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PLATFORMS, SERVICES_SECTION } from "../_config/platforms";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Figma SMM Panel Services 1:9696 — platform pills switch the showcase panel. */
export function ServicesTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = PLATFORMS[activeIndex] ?? PLATFORMS[0];

  return (
    <section id="services" className="relative bg-background">
      {/* Figma BG 1:9697 (1920x1263, top-aligned, unclipped — bleeds 58px below
          the 1205px section): a #D9D9D9 rect with the texture blended
          Luminosity over it (1:9699), group opacity 20% in Figma. That stack
          reads as a neutral dark-grey texture there, so
          services-bg-grey-v2.png is the exported texture converted to greyscale
          (its own luminance, no boost) and shown at the group's 20%; the raw
          export's purple cast composited to near-black plum instead. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-full opacity-20 lg:h-[104.8%]">
        <Image
          src={SERVICES_SECTION.bgSrc}
          alt=""
          fill
          sizes="1920px"
          className="object-cover object-top"
        />
      </div>

      {/* Figma Div top/bottom 1:9701/1:9799: 1px container-width line,
          transparent -> #FF7700 at 50% -> transparent, soft gold shadow. */}
      <div aria-hidden="true" className="container-x relative">
        <div className="h-px bg-[linear-gradient(to_right,transparent,#ff7700_50%,transparent)] shadow-[0_4px_16px_#c8a15e]" />
      </div>

      <div className="container-x relative py-24 lg:pt-21.75 lg:pb-20.25">
        <SectionHeading
          eyebrow={SERVICES_SECTION.eyebrow}
          title={
            <>
              {SERVICES_SECTION.titleBefore}{" "}
              <span className="text-primary-light">{SERVICES_SECTION.titleAccent}</span>{" "}
              {SERVICES_SECTION.titleAfter}
            </>
          }
          description={SERVICES_SECTION.description}
        />

        <Reveal delayMs={100}>
          {/* Figma Tab 1:9722: two justified rows, 6 × 220px then 7 × 186px, 16px gaps. */}
          <div
            role="tablist"
            aria-label="SMM platforms"
            className="-mx-6 mt-12 flex gap-3 overflow-x-auto px-6 pb-2 scrollbar-none sm:mx-0 sm:block sm:space-y-4 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {[PLATFORMS.slice(0, 6), PLATFORMS.slice(6)].map((row, rowIndex) => (
              <div
                key={row[0]?.slug}
                className={`contents sm:grid sm:grid-cols-3 sm:gap-4 ${rowIndex === 0 ? "lg:grid-cols-6" : "lg:grid-cols-7"}`}
              >
                {row.map((platform) => {
                  const index = PLATFORMS.indexOf(platform);
                  const selected = index === activeIndex;
                  return (
                    <button
                      key={platform.slug}
                      type="button"
                      role="tab"
                      id={`platform-tab-${platform.slug}`}
                      aria-selected={selected}
                      aria-controls="platform-panel"
                      onClick={() => setActiveIndex(index)}
                      className={`inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-xl border px-4 text-base whitespace-nowrap font-semibold transition focus-visible:outline-2 focus-visible:outline-primary ${
                        selected
                          ? "btn-linear-gradient border-transparent text-white"
                          : "border-primary/40 bg-background/30 text-foreground backdrop-blur hover:border-primary hover:bg-primary/10"
                      }`}
                    >
                      <Image
                        src={platform.iconSrc}
                        alt=""
                        width={48}
                        height={48}
                        className="h-6 w-6 object-contain"
                      />
                      {platform.label}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div
            id="platform-panel"
            role="tabpanel"
            aria-labelledby={`platform-tab-${active.slug}`}
            className="relative mt-10 overflow-hidden rounded-3xl border border-primary/40"
          >
            <Image
              src={SERVICES_SECTION.panelBgSrc}
              alt=""
              fill
              sizes="1400px"
              className="object-cover light:opacity-15"
            />
            <div className="relative grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-2">
              <Image
                key={active.slug}
                src={active.panelArtSrc}
                alt={`${active.label} SMM panel illustration`}
                width={700}
                height={520}
                className="mx-auto max-h-105 w-full object-contain"
              />
              <div>
                <h3 className="text-2xl font-semibold text-primary-light">{active.panelTitle}</h3>
                <p className="mt-4 max-w-150 text-4 leading-[1.6] font-medium text-foreground/90">
                  {active.panelBody}
                </p>
                <Button href="#services" className="mt-7">
                  {active.ctaLabel} <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button href={SERVICES_SECTION.viewMoreCta.href}>
              {SERVICES_SECTION.viewMoreCta.label} <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Reveal>
      </div>

      <div aria-hidden="true" className="container-x relative">
        <div className="h-px bg-[linear-gradient(to_right,transparent,#ff7700_50%,transparent)] shadow-[0_4px_16px_#c8a15e]" />
      </div>
    </section>
  );
}
