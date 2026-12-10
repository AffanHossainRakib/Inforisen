"use client";

import Image from "next/image";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { FAQ_ITEMS, FAQ_SECTION } from "../_config/feedback";
import { Reveal } from "./Reveal";

/** Figma FAQ 1:11641 — intro left, accordion right, first item open. */
export function Faq() {
  return (
    <section id="faq" className="relative overflow-hidden">
      <Image src={FAQ_SECTION.bgSrc} alt="" fill sizes="1920px" className="object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-black/60 via-black/30 to-black/70"
      />
      <div className="container-x relative grid items-start gap-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <span className="inline-flex rounded-md border border-primary/50 bg-black/60 px-3 py-1 text-3 font-semibold tracking-[1.8px] text-primary-light uppercase">
            {FAQ_SECTION.eyebrow}
          </span>
          <h2 className="mt-6 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-white">
            <span className="text-primary-light">{FAQ_SECTION.titleLine1}</span>{" "}
            {FAQ_SECTION.titleLine2}
          </h2>
          <p className="mt-5 max-w-70 text-sm leading-5.25 font-medium text-white/85">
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
