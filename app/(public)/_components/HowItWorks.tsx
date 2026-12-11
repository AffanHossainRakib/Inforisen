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
      <div className="container-x relative py-24">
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

        <ol className="relative mt-14 grid gap-6 lg:grid-cols-2">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} delayMs={index * 80}>
              <li className="relative rounded-2xl border border-foreground/10 bg-panel/90 p-7 backdrop-blur">
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-3 flex h-7 w-9 items-center justify-center rounded-md bg-linear-to-b from-primary-light to-primary-deep text-xs font-bold text-white shadow-sm"
                >
                  {step.numeral}
                </span>
                <h3 className="pl-4 text-2xl font-semibold text-foreground">{step.title}</h3>
                <p className="mt-3 pl-4 text-sm leading-5.25 font-medium text-foreground/75">
                  {step.body}
                </p>
                <div className="mt-6 pl-4">
                  <Button
                    href={step.ctaHref}
                    variant={step.primary ? "primary" : "outline"}
                    size="sm"
                    className={`h-11 px-5 ${step.primary ? "" : "text-primary-light!"}`}
                  >
                    {step.primary ? <LockIcon className="h-3.5 w-3.5" /> : null}
                    {step.ctaLabel}
                  </Button>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 text-center">
          <Button href={HOW_IT_WORKS.cta.href}>
            {HOW_IT_WORKS.cta.label} <span aria-hidden="true">↗</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
