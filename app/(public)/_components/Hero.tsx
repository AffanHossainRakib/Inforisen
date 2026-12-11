import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { LockIcon } from "@/components/ui/LockIcon";
import { HERO } from "../_config/hero";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/** Figma Hero Section 1:9524. The sign-in form nodes in the file are clipped in the
 *  rendered frame (tab state), so the visible CTA-button pair is reproduced. */
export function Hero() {
  return (
    <section id="home" data-on-dark className="relative overflow-hidden bg-background">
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
          <Eyebrow sparkle={false}>{HERO.badge}</Eyebrow>
          <h1 className="mt-6 max-w-163.5 font-display text-12 leading-[1.2] font-normal text-white">
            {HERO.titleBefore}
            <br />
            <span className="text-primary-light">{HERO.titleAccent}</span> {HERO.titleAfter}
          </h1>
          <p className="mt-6 max-w-xl text-4 leading-[1.6] font-medium text-white/90">
            {HERO.support}
          </p>
          <p className="mt-3 max-w-xl text-4 leading-[1.6] font-medium text-[#d2d2d2]">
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
