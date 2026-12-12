"use client";

import Image from "next/image";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { FAQ_ITEMS, FAQ_SECTION } from "../_config/feedback";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/** Figma FAQ 1:11641 — intro left, accordion right, first item open. */
export function Faq() {
  return (
    <section id="faq" className="relative overflow-hidden bg-background">
      <Image
        src={FAQ_SECTION.bgSrc}
        alt=""
        fill
        sizes="1920px"
        className="-scale-x-100 object-cover light:opacity-15"
      />
      {/* Figma 1:11642: photo with a solid black fill at 85% on top. */}
      <div aria-hidden="true" className="absolute inset-0 bg-background/85" />
      <div className="container-x relative grid items-start gap-12 py-24 lg:pt-26 lg:pb-47.75 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <Eyebrow>{FAQ_SECTION.eyebrow}</Eyebrow>
          <h2 className="mt-6 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-foreground">
            <span className="text-primary-light">{FAQ_SECTION.titleLine1}</span>
            <br />
            {FAQ_SECTION.titleLine2}
          </h2>
          <p className="mt-5 max-w-70 text-sm leading-5.25 font-medium text-foreground/85">
            {FAQ_SECTION.body}
          </p>
          <Button href={FAQ_SECTION.cta.href} className="mt-8">
            {FAQ_SECTION.cta.label} <span aria-hidden="true">↗</span>
          </Button>
        </Reveal>
        <Reveal delayMs={120}>
          <Accordion items={FAQ_ITEMS} idPrefix="faq" defaultOpenIndex={0} />
        </Reveal>
      </div>
    </section>
  );
}
