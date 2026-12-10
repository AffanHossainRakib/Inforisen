import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { AFFILIATE } from "../_config/benefits";
import { Reveal } from "./Reveal";

/** Figma Affiliate & Child Panel 1:11215. */
export function AffiliatePanel() {
  return (
    <section id="affiliate" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="flare pointer-events-none absolute top-0 left-0 h-110 w-110 -translate-x-1/3"
      />
      <div className="container-x relative grid items-center gap-12 py-24 lg:grid-cols-2">
        <Reveal>
          <span className="inline-flex rounded-md border border-primary/50 bg-black/60 px-3 py-1 text-3 font-semibold tracking-[1.8px] text-primary-light uppercase">
            {AFFILIATE.eyebrow}
          </span>
          <h2 className="mt-6 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-white">
            {AFFILIATE.titleLine1}{" "}
            <span className="text-primary-light">{AFFILIATE.titleLine2}</span>
          </h2>
          <p className="mt-5 max-w-130 text-sm leading-5.25 font-medium text-white/80">
            {AFFILIATE.body}
          </p>
          <p className="mt-4 text-base font-semibold text-primary-light">{AFFILIATE.subline}</p>
          <Button href={AFFILIATE.cta.href} className="mt-8">
            {AFFILIATE.cta.label}
          </Button>
        </Reveal>
        <Reveal delayMs={120}>
          <Image
            src={AFFILIATE.artSrc}
            alt={AFFILIATE.artAlt}
            width={760}
            height={640}
            sizes="(max-width: 1024px) 100vw, 600px"
            className="mx-auto w-full max-w-150 object-contain"
          />
        </Reveal>
      </div>
    </section>
  );
}
