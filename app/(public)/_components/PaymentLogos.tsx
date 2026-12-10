import Image from "next/image";
import { PAYMENT_LOGOS } from "../_config/blogs";
import { Reveal } from "./Reveal";

/**
 * Figma Payments 1:11779 — PayStation + EPS logo card grids.
 * Cards are whole exported Figma card renders (logo + card background baked in).
 */
export function PaymentLogos() {
  return (
    <section id="payment-logos" className="relative overflow-hidden">
      <div className="container-x py-24">
        <Reveal>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-sm text-white/70">{PAYMENT_LOGOS.payStationLabel}</span>
            <span className="text-2xl font-extrabold text-purple-400 italic">
              Pay<span className="text-white">Station</span>
            </span>
          </p>
          <ul
            className="mt-6 grid grid-cols-4 gap-3 md:grid-cols-8"
            aria-label="PayStation accepted payment methods"
          >
            {PAYMENT_LOGOS.payStationCards.map((card) => (
              <li key={card.src}>
                <Image
                  src={card.src}
                  alt={card.alt}
                  width={300}
                  height={340}
                  sizes="(max-width: 768px) 25vw, 155px"
                  className="w-full rounded-xl border border-primary/25 object-cover transition hover:border-primary/70"
                />
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delayMs={100} className="mt-20">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-2xl font-semibold text-emerald-400">
              {PAYMENT_LOGOS.epsLabel}
            </span>
            <span className="text-3xl font-black tracking-tight text-rose-500 italic">EPS</span>
          </p>
          <ul
            className="mt-6 grid grid-cols-4 gap-3 md:grid-cols-7"
            aria-label="EPS accepted payment methods"
          >
            {PAYMENT_LOGOS.epsCards.map((card) => (
              <li key={card.src}>
                <Image
                  src={card.src}
                  alt={card.alt}
                  width={300}
                  height={340}
                  sizes="(max-width: 768px) 25vw, 178px"
                  className="w-full rounded-xl border border-primary/25 object-cover transition hover:border-primary/70"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
