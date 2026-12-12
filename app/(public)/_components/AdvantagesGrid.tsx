import { Button } from "@/components/ui/Button";
import { ADVANTAGES, ADVANTAGES_INTRO } from "../_config/sections";
import { FeatureCard } from "./FeatureCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Figma The key Power 1:10893 — nine advantage cards + Buy Now. */
export function AdvantagesGrid() {
  return (
    <section id="advantages" className="relative overflow-hidden">
      {/* Figma Bg 1:10894: blurred orange vectors occupy the top 1470px of the
          1607px section (91.5%), centred horizontally. */}
      <div
        aria-hidden="true"
        className="flare pointer-events-none absolute top-0 left-1/2 h-[91.5%] w-[150%] -translate-x-1/2 opacity-60"
      />
      <div className="container-x relative py-24 lg:pt-10 lg:pb-8.5">
        <SectionHeading
          eyebrow={ADVANTAGES_INTRO.eyebrow}
          title={
            <>
              {ADVANTAGES_INTRO.titleBefore}{" "}
              <span className="text-primary-light">{ADVANTAGES_INTRO.titleAccent}</span>
            </>
          }
          description={ADVANTAGES_INTRO.description}
        />
        <Reveal delayMs={100}>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((feature, index) => (
              <li key={feature.title}>
                <FeatureCard
                  feature={feature}
                  variant={index % 3 === 1 ? "gradient-up" : "gradient"}
                />
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Button href={ADVANTAGES_INTRO.cta.href}>
              {ADVANTAGES_INTRO.cta.label} <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
