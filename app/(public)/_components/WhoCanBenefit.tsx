"use client";

import Image from "next/image";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { BENEFIT_ITEMS, BENEFITS } from "../_config/benefits";
import { Reveal } from "./Reveal";

/** Figma Social Media Marketing / Who Can Benefit 1:11131 — accordion, first item open. */
export function WhoCanBenefit() {
  return (
    <section id="benefits" className="relative overflow-hidden">
      <Image src={BENEFITS.bgSrc} alt="" fill sizes="1920px" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
      <div className="container-x relative grid items-start gap-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <span className="inline-flex rounded-md border border-primary/50 bg-black/60 px-3 py-1 text-3 font-semibold tracking-[1.8px] text-primary-light uppercase">
            {BENEFITS.eyebrow}
          </span>
          <h2 className="mt-6 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-white">
            {BENEFITS.titleLine1} <span className="text-primary-light">{BENEFITS.titleLine2}</span>
          </h2>
          <p className="mt-5 max-w-90 text-sm leading-5.25 font-medium text-white/80">
            {BENEFITS.body}
          </p>
          <Button href={BENEFITS.cta.href} className="mt-8">
            {BENEFITS.cta.label} <span aria-hidden="true">↗</span>
          </Button>
        </Reveal>
        <Reveal delayMs={120}>
          <Accordion items={BENEFIT_ITEMS} idPrefix="benefit" defaultOpenIndex={0} />
        </Reveal>
      </div>
    </section>
  );
}
