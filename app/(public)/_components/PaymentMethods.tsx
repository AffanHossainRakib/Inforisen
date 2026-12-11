import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { PAYMENT_METHODS } from "../_config/sections";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Figma Payment Methods 1:10636 — heading, methods copy, orbit logo graphic. */
export function PaymentMethods() {
  return (
    <section id="payments" className="relative overflow-hidden">
      <div className="container-x relative py-24 text-center lg:pt-1.5 lg:pb-[106px]">
        <SectionHeading
          eyebrow={PAYMENT_METHODS.eyebrow}
          title={
            <>
              <span className="text-primary-light">{PAYMENT_METHODS.titleAccent}</span>
              <br />
              {PAYMENT_METHODS.titleRest}
            </>
          }
          description={PAYMENT_METHODS.body}
        />
        <Reveal delayMs={80} className="mt-9">
          <Button href={PAYMENT_METHODS.cta.href}>
            {PAYMENT_METHODS.cta.label} <span aria-hidden="true">↗</span>
          </Button>
        </Reveal>
        <Reveal delayMs={160} className="mt-10">
          <Image
            src={PAYMENT_METHODS.orbitSrc}
            alt={PAYMENT_METHODS.orbitAlt}
            width={1400}
            height={524}
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="mx-auto w-full object-contain"
          />
        </Reveal>
      </div>
    </section>
  );
}
