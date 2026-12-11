import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { LockIcon } from "@/components/ui/LockIcon";
import { STORY } from "../_config/sections";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/** Figma SMM Panel Services Provider / Story 1:10817. */
export function StoryBehind() {
  return (
    <section id="story" className="relative overflow-hidden">
      {/* Figma bg 1:10819: blurred light rays + fading grid, exported as SVG. */}
      <Image
        src="/figma/rays-bg.svg"
        alt=""
        fill
        className="pointer-events-none object-cover object-top"
      />
      <div className="container-x relative grid items-center gap-12 py-24 lg:grid-cols-2 lg:pt-[90px] lg:pb-[85px]">
        <Reveal>
          <Eyebrow>{STORY.eyebrow}</Eyebrow>
          <h2 className="mt-6 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-foreground">
            {STORY.titleBefore} <span className="text-primary-light">{STORY.titleAccent}</span>
          </h2>
          {STORY.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-5 max-w-130 text-sm leading-5.25 font-medium text-foreground/80"
            >
              {paragraph}
            </p>
          ))}
          <Button href={STORY.cta.href} className="mt-8">
            <LockIcon />
            {STORY.cta.label}
          </Button>
        </Reveal>
        <Reveal delayMs={120}>
          <Image
            src={STORY.artSrc}
            alt={STORY.artAlt}
            width={639}
            height={580}
            className="mx-auto w-full max-w-160"
          />
        </Reveal>
      </div>
    </section>
  );
}
