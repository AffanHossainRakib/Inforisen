import { Button } from "@/components/ui/Button";
import { INTRO } from "../_config/hero";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/** Figma star group 1:9593: eight solid #FF8A3D four-point stars (14–56px)
 *  scattered across the section at 50% group opacity. Positions/sizes are
 *  % of the 1920x395 Figma frame. */
const STARS = [
  { left: "51.9%", top: "6.3%", size: 14 },
  { left: "6.6%", top: "83%", size: 21 },
  { left: "25.8%", top: "75.9%", size: 56 },
  { left: "38.5%", top: "47.8%", size: 28 },
  { left: "13%", top: "24.8%", size: 16 },
  { left: "59%", top: "68.9%", size: 28 },
  { left: "74.4%", top: "43.8%", size: 14 },
  { left: "92.7%", top: "26.8%", size: 14 },
];

/** Figma "#1 Global Growth Platform" frame 1:9580. */
export function IntroPlatform() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50">
        {STARS.map((star) => (
          <svg
            key={`${star.left}-${star.top}`}
            viewBox="0 0 24 24"
            className="absolute"
            style={{ left: star.left, top: star.top, width: star.size, height: star.size }}
            fill="var(--primary-light)"
          >
            <path d="M12 1c.8 6.5 3.5 9.2 10 10-6.5.8-9.2 3.5-10 10-.8-6.5-3.5-9.2-10-10 6.5-.8 9.2-3.5 10-10Z" />
          </svg>
        ))}
      </div>
      <div className="container-x relative grid items-center gap-10 py-20 lg:grid-cols-2 lg:pt-21.5">
        <Reveal>
          <Eyebrow sparkle={false}>{INTRO.eyebrow}</Eyebrow>
          <h2 className="mt-6 font-brand text-9 leading-[1.33] font-medium text-primary-light">
            {INTRO.headingAccent}
          </h2>
          <p className="mt-2 font-brand text-8 leading-[1.4] font-medium text-foreground">
            {INTRO.heading}
          </p>
        </Reveal>
        <Reveal delayMs={120}>
          <p className="max-w-150 text-4 leading-[1.6] font-medium text-foreground/85">
            {INTRO.body}
          </p>
          <Button href={INTRO.cta.href} className="mt-8">
            {INTRO.cta.label}
            <span aria-hidden="true">↗</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
