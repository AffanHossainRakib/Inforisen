import Image from "next/image";
import { WHY_CHOOSE_US } from "../_config/benefits";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/** Figma Why Users Choose Us? 1:11260 — rating cards over orange rays. Rays and
 *  card glow recreated in CSS; the three rating cards are exported Figma renders. */
export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative overflow-hidden">
      {/* Figma Bg-gradient 1:11261: sunburst wedges at 20% opacity, radiating
          from (50%, ~58%) of the 600px section; wedge colours run
          cream #FFF6ED -> #FF8A3D -> dark red #7E2610 around the circle,
          each blurred (layer blur 50) which the small CSS blur approximates. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 blur-[3px] light:opacity-30"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 58%, #fff6ed 0deg, #ffebd4 36deg, #ffd2a8 72deg, #ffb271 108deg, #ff8a3d 144deg, #fe6511 180deg, #ef4b07 216deg, #c63508 252deg, #9d2b0f 288deg, #7e2610 324deg, #fff6ed 360deg)",
        }}
      />
      <div className="container-x relative py-24 text-center lg:pt-21.5 lg:pb-25.5">
        <Reveal>
          <Eyebrow>{WHY_CHOOSE_US.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-foreground">
            {WHY_CHOOSE_US.title}
          </h2>
        </Reveal>
        <Reveal delayMs={100}>
          <ul className="mx-auto mt-12 grid max-w-350 gap-6 sm:grid-cols-3">
            {WHY_CHOOSE_US.ratings.map((rating) => (
              <li key={rating.src}>
                <Image
                  src={rating.src}
                  alt={rating.alt}
                  width={670}
                  height={368}
                  sizes="(max-width: 1024px) 100vw, 447px"
                  className="w-full rounded-2xl object-contain"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
