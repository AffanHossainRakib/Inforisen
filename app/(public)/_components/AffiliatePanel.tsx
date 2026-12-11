import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { LockIcon } from "@/components/ui/LockIcon";
import { AFFILIATE } from "../_config/benefits";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/** Figma Affiliate & Child Panel 1:11215. */
export function AffiliatePanel() {
  return (
    <section id="affiliate" className="relative overflow-hidden">
      {/* Figma bg 1:11216: same light-ray group as the Story section. */}
      <Image
        src="/figma/rays-bg.svg"
        alt=""
        fill
        className="pointer-events-none object-cover object-top"
      />
      <div className="container-x relative grid items-center gap-12 py-24 lg:grid-cols-2 lg:pt-11 lg:pb-[62px]">
        <Reveal>
          <Eyebrow>{AFFILIATE.eyebrow}</Eyebrow>
          <h2 className="mt-6 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-foreground">
            {AFFILIATE.titleLine1}{" "}
            <span className="text-primary-light">{AFFILIATE.titleAccent}</span>
            <br />
            <span className="text-primary-light">{AFFILIATE.titleLine2}</span>
          </h2>
          <p className="mt-5 max-w-130 text-sm leading-5.25 font-medium text-foreground/80">
            {AFFILIATE.body}
          </p>
          <p className="mt-4 text-sm leading-5.25 font-medium text-foreground/80">
            {AFFILIATE.subline}
          </p>
          <Button href={AFFILIATE.cta.href} className="mt-8">
            <LockIcon />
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
