import { Button } from "@/components/ui/Button";
import { HOW_IT_WORKS, STEPS } from "../_config/sections";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Figma How to Use Our SMM Panel 1:9800 — step cards over a world-map graphic. */
export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden">
      {/* Dotted-map CSS fallback until how-world-map.svg export lands (Figma 429);
          swap for <Image src={HOW_IT_WORKS.mapSrc}> once downloaded. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent_75%)]"
        style={{
          backgroundImage: "radial-gradient(rgb(255 119 0 / 0.55) 1.6px, transparent 1.7px)",
          backgroundSize: "22px 22px",
        }}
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
            <Reveal
              key={step.title}
              delayMs={index * 80}
              className={index % 2 === 1 ? "lg:mt-10" : ""}
            >
              <li className="relative rounded-2xl border border-white/10 bg-panel/90 p-7 backdrop-blur">
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-3 flex h-7 w-9 items-center justify-center rounded-md bg-linear-to-b from-primary-light to-primary-deep text-xs font-bold text-white shadow-sm"
                >
                  {step.numeral}
                </span>
                <h3 className="pl-4 text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 pl-4 text-sm leading-5.25 font-medium text-white/75">
                  {step.body}
                </p>
                <div className="mt-6 pl-4">
                  <Button
                    href={step.ctaHref}
                    variant={step.primary ? "primary" : "outline"}
                    size="sm"
                    className="h-11 px-5"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>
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
