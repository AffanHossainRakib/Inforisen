import { Button } from "@/components/ui/Button";
import { STORY } from "../_config/sections";
import { Reveal } from "./Reveal";

/** Figma SMM Panel Services Provider / Story 1:10817. */
export function StoryBehind() {
  return (
    <section id="story" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="flare pointer-events-none absolute top-0 right-0 h-130 w-130 translate-x-1/4"
      />
      <div className="container-x relative grid items-center gap-12 py-24 lg:grid-cols-2">
        <Reveal>
          <span className="inline-flex rounded-md border border-primary/50 bg-black/60 px-3 py-1 text-3 font-semibold tracking-[1.8px] text-primary-light uppercase">
            {STORY.eyebrow}
          </span>
          <h2 className="mt-6 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-white">
            {STORY.titleBefore} <span className="text-primary-light">{STORY.titleAccent}</span>
          </h2>
          {STORY.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-5 max-w-130 text-sm leading-5.25 font-medium text-white/80"
            >
              {paragraph}
            </p>
          ))}
          <Button href={STORY.cta.href} className="mt-8">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="4" y="10" width="16" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            {STORY.cta.label}
          </Button>
        </Reveal>
        <Reveal delayMs={120}>
          {/* CSS coin fallback until story-art export lands (Figma 429); swap for
              <Image src={STORY.artSrc}> once downloaded. */}
          <div
            aria-label={STORY.artAlt}
            role="img"
            className="relative mx-auto aspect-square w-full max-w-140"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-primary/35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-16 rounded-full border border-primary/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-32 rounded-full bg-linear-to-b from-primary-light to-primary-deep shadow-[0_0_80px_rgb(255_119_0/0.45)]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center text-8xl font-bold text-white"
            >
              ₿
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
