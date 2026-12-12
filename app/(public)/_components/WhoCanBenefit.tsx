"use client";

import Image from "next/image";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { BENEFIT_ITEMS, BENEFITS } from "../_config/benefits";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/** Figma Social Media Marketing / Who Can Benefit 1:11131 — accordion, first item open. */
export function WhoCanBenefit() {
  return (
    <section id="benefits" className="relative overflow-hidden bg-background">
      {/* Figma BG 1:11132 is 1920x1283 (taller than the 932px section, clipped
          at its bottom) — top-aligned so the wave lines start at the top. */}
      <Image
        src={BENEFITS.bgSrc}
        alt=""
        fill
        sizes="1920px"
        className="object-cover object-top light:opacity-15"
      />
      <div className="container-x relative grid items-start gap-12 py-24 lg:pt-49.5 lg:pb-49.25 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <Eyebrow>{BENEFITS.eyebrow}</Eyebrow>
          <h2 className="mt-6 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-foreground">
            <span className="text-primary-light">{BENEFITS.titleAccent}</span> {BENEFITS.titleRest}
            <br />
            {BENEFITS.titleLine2}
          </h2>
          <p className="mt-5 max-w-90 text-sm leading-5.25 font-medium text-foreground/80">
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
