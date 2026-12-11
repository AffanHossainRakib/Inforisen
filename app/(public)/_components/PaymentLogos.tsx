import Image from "next/image";
import { PAYMENT_LOGOS } from "../_config/blogs";
import { Reveal } from "./Reveal";

type Card = (typeof PAYMENT_LOGOS.payStationCards)[number];

/** Dark theme: the Figma card render (dark lightning background with the logo baked in).
 *  Light theme: the same logo, exported from Figma, centred on a light card. */
function PaymentCard({ card, width, sizes }: { card: Card; width: number; sizes: string }) {
  const frame = "w-full rounded-xl border border-primary/25 transition hover:border-primary/70";
  return (
    <>
      <Image
        src={card.src}
        alt={card.alt}
        width={width}
        height={150}
        sizes={sizes}
        className={`${frame} object-cover light:hidden`}
      />
      <div
        className={`${frame} hidden items-center justify-center bg-panel light:flex`}
        style={{ aspectRatio: `${width} / 150` }}
      >
        <Image
          src={card.logo}
          alt={card.alt}
          width={card.logoSize[0]}
          height={card.logoSize[1]}
          style={{ width: `${card.logoWidth}%` }}
          className="h-auto"
        />
      </div>
    </>
  );
}

/** Figma Payments 1:11779 — PayStation + EPS logo card grids. */
export function PaymentLogos() {
  return (
    <section id="payment-logos" className="relative overflow-hidden">
      <div className="container-x py-24 lg:pt-14 lg:pb-6">
        {/* Figma Pay Station 1:11780: 2px #FF8A3D outlined panel, page-coloured "folder tab" label
            (Verified by + PayStation logo) overlapping the top edge. */}
        <Reveal className="relative mt-16 rounded-[20px] border-2 border-primary-light px-4 pt-12 pb-6 sm:px-10">
          <div className="absolute -top-15.5 left-6 flex h-21.75 w-52.5 flex-col justify-center gap-0.5 rounded-2xl bg-background px-3.5 sm:left-30">
            <span className="text-base font-bold text-panel-light light:text-foreground">
              {PAYMENT_LOGOS.payStationLabel}
            </span>
            <Image src="/figma/paystation-badge.png" alt="PayStation" width={183} height={57} />
          </div>
          <ul
            className="grid grid-cols-4 gap-3 md:grid-cols-8"
            aria-label="PayStation accepted payment methods"
          >
            {PAYMENT_LOGOS.payStationCards.map((card) => (
              <li key={card.src}>
                <PaymentCard card={card} width={233} sizes="(max-width: 768px) 25vw, 155px" />
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Figma EPS 1:11940: page-coloured panel (black in dark), two tabs ("Pay With" + EPS logo). */}
        <Reveal
          delayMs={100}
          className="relative mt-32 rounded-[20px] border-2 border-primary-light bg-background px-4 pt-12 pb-6 sm:px-10"
        >
          <div className="absolute -top-19.5 left-6 flex items-end sm:left-30">
            <span className="flex h-18.75 items-center rounded-2xl bg-background px-3 text-2xl font-bold text-[#0d6b4f] sm:w-52.5 sm:px-4.5 sm:text-[40px]">
              {PAYMENT_LOGOS.epsLabel}
            </span>
            <span className="flex h-27 w-40 items-center justify-center rounded-2xl bg-background px-3 sm:w-50">
              <Image src="/figma/eps-badge.png" alt="EPS" width={178} height={108} />
            </span>
          </div>
          <ul
            className="grid grid-cols-4 gap-3 md:grid-cols-7"
            aria-label="EPS accepted payment methods"
          >
            {PAYMENT_LOGOS.epsCards.map((card) => (
              <li key={card.src}>
                <PaymentCard card={card} width={268} sizes="(max-width: 768px) 25vw, 178px" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
