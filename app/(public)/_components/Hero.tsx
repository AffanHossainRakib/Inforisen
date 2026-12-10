import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { HERO } from "../_config/hero";
import { Reveal } from "./Reveal";

function LockIcon() {
  return (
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
  );
}

/** Figma Hero Section 1:9524. The sign-in form nodes in the file are clipped in the
 *  rendered frame (tab state), so the visible CTA-button pair is reproduced. */
export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <Image
        src={HERO.bgSrc}
        alt=""
        fill
        priority
        sizes="1920px"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-black/70 via-black/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black via-transparent to-black/40"
      />

      <div className="container-x relative grid items-center gap-10 pt-36 pb-20 lg:grid-cols-2 lg:pt-44">
        <Reveal>
          <span className="inline-flex rounded-md border border-primary/50 bg-black/60 px-3 py-1 text-3 font-semibold tracking-[1.8px] text-primary-light uppercase">
            {HERO.badge}
          </span>
          <h1 className="mt-6 font-display text-12 leading-[1.2] font-normal text-white">
            {HERO.titleBefore} <span className="text-primary-light">{HERO.titleAccent}</span>{" "}
            {HERO.titleAfter}
          </h1>
          <p className="mt-6 max-w-144 text-4 leading-[1.6] font-medium text-white/90">
            {HERO.support}
          </p>
          <p className="mt-3 max-w-144 text-4 leading-[1.6] font-medium text-primary-light">
            {HERO.offer}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={HERO.primaryCta.href} className="min-w-45">
              <LockIcon />
              {HERO.primaryCta.label}
            </Button>
            <Button href={HERO.secondaryCta.href} variant="outline" className="min-w-45">
              {HERO.secondaryCta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delayMs={120}>
          <Image
            src={HERO.artSrc}
            alt={HERO.artAlt}
            width={1100}
            height={1100}
            priority
            className="mx-auto w-full max-w-170 object-contain"
          />
        </Reveal>
      </div>
    </section>
  );
}
