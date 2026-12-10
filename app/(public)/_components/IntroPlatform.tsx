import { Button } from "@/components/ui/Button";
import { INTRO } from "../_config/hero";
import { Reveal } from "./Reveal";

/** Figma "#1 Global Growth Platform" frame 1:9580. */
export function IntroPlatform() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="flare pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-x-1/2"
      />
      <div className="container-x relative grid items-center gap-10 py-20 lg:grid-cols-2">
        <Reveal>
          <span className="inline-flex rounded-md border border-primary/50 bg-black/60 px-3 py-1 text-3 font-semibold tracking-[1.8px] text-primary-light uppercase">
            {INTRO.eyebrow}
          </span>
          <h2 className="mt-6 font-brand text-9 leading-[1.33] font-medium text-primary-light">
            {INTRO.headingAccent}
          </h2>
          <p className="mt-2 font-brand text-8 leading-[1.4] font-medium text-white">
            {INTRO.heading}
          </p>
        </Reveal>
        <Reveal delayMs={120}>
          <p className="max-w-150 text-4 leading-[1.6] font-medium text-white/85">{INTRO.body}</p>
          <Button href={INTRO.cta.href} className="mt-8">
            {INTRO.cta.label}
            <span aria-hidden="true">↗</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
