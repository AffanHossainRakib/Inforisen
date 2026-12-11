import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { LockIcon } from "@/components/ui/LockIcon";
import { HOW_IT_WORKS, STEPS } from "../_config/sections";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Figma How to Use Our SMM Panel 1:9800 — step cards over a world-map graphic. */
export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden">
      {/* Figma World Map 1:9801: 1400×1232, 212px below the section top, 10% opacity. */}
      <Image
        src={HOW_IT_WORKS.mapSrc}
        alt=""
        width={1400}
        height={1232}
        className="pointer-events-none absolute top-53 left-1/2 w-350 max-w-none -translate-x-1/2 opacity-10"
      />
      <div className="container-x relative py-24 lg:pt-1.5 lg:pb-0">
        <SectionHeading
          eyebrow={HOW_IT_WORKS.eyebrow}
          title={
            <>
              {HOW_IT_WORKS.titleLine1}
              <br />
              <span className="text-primary-light">{HOW_IT_WORKS.titleLine2}</span>
            </>
          }
        />

        {/* Figma Card 1:10554: 654×234 cards (32/40 padding, 20px radius) in a 2-column grid
            with 60px gaps; a 32px numeral badge overlaps each card's left edge by 16px. */}
        <ol className="relative mt-15 grid gap-6 lg:grid-cols-2 lg:gap-15">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} delayMs={index * 80}>
              <li className="relative h-full pl-4">
                <span
                  aria-hidden="true"
                  className="absolute top-9 left-0 z-10 flex h-8 w-8 items-center justify-center rounded bg-linear-to-b from-primary-light to-primary-deep text-xs font-bold text-white shadow-sm"
                >
                  {step.numeral}
                </span>
                <div className="h-full rounded-[20px] border border-foreground/10 bg-panel/90 px-10 py-8 backdrop-blur">
                  <h3 className="text-2xl leading-9 font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-3 max-w-137.5 text-sm leading-5.25 font-medium text-foreground/75">
                    {step.body}
                  </p>
                  <Button
                    href={step.ctaHref}
                    variant={step.primary ? "primary" : "outline"}
                    className={`mt-6 ${step.primary ? "" : "text-primary-light!"}`}
                  >
                    {step.primary ? <LockIcon /> : null}
                    {step.ctaLabel}
                  </Button>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-15 text-center">
          <Button href={HOW_IT_WORKS.cta.href}>
            {HOW_IT_WORKS.cta.label} <span aria-hidden="true">↗</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
