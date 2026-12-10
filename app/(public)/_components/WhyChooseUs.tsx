import Image from "next/image";
import { WHY_CHOOSE_US } from "../_config/benefits";
import { Reveal } from "./Reveal";

/** Figma Why Users Choose Us? 1:11260 — rating cards over orange rays. Rays and
 *  card glow recreated in CSS; the three rating cards are exported Figma renders. */
export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden"
      style={{
        background:
          "conic-gradient(from 200deg at 50% 120%, #ff7700 0deg, #ffb37a 24deg, #e85d04 52deg, #ff8a3d 84deg, #c2410c 120deg, #ff7700 160deg, #7c2d12 200deg, #ff8a3d 250deg, #e85d04 300deg, #ff7700 360deg)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-black/70 via-transparent to-black/70"
      />
      <div className="container-x relative py-24 text-center">
        <Reveal>
          <span className="inline-flex rounded-md bg-black px-3 py-1 text-3 font-semibold tracking-[1.8px] text-primary-light uppercase">
            {WHY_CHOOSE_US.eyebrow}
          </span>
          <h2 className="mt-5 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-white">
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
