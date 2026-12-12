import Image from "next/image";
import { COUNTRIES, COUNTRIES_SECTION } from "../_config/feedback";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Figma bracket Vector33 (e.g. 1:11628): 180x248 open-sided rounded rect,
 *  6px stroke, horizontal gradient transparent -> #FDF5A6 -> #FF8A3D at 70%. */
function Bracket({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute -top-6 hidden h-62 w-45 md:block ${
        side === "left" ? "-right-6" : "-left-6 -scale-x-100"
      }`}
    >
      <svg viewBox="0 0 180 248" className="h-full w-full" fill="none">
        <defs>
          <linearGradient id="countries-bracket" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0.08" stopColor="#fdf5a6" stopOpacity="0" />
            <stop offset="0.71" stopColor="#fdf5a6" />
            <stop offset="1" stopColor="#ff8a3d" />
          </linearGradient>
        </defs>
        <path
          d="M3 3 H153 A24 24 0 0 1 177 27 V221 A24 24 0 0 1 153 245 H3"
          stroke="url(#countries-bracket)"
          strokeWidth="6"
          opacity="0.7"
        />
      </svg>
    </span>
  );
}

/** Figma Best SMM Panel Provider By Countries 1:11584 — alternating timeline cards. */
export function CountriesTimeline() {
  return (
    <section id="countries" className="relative overflow-hidden bg-background">
      {/* Figma bg 1:11585 is a radial gradient (orange 30% → clear → orange 30%), not an image. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(farthest-corner_at_100%_99%,rgb(255_138_61/0.3),transparent_50%,rgb(255_138_61/0.3))]"
      />
      <div className="container-x relative py-24 lg:pt-21.5 lg:pb-25.75">
        <SectionHeading
          eyebrow={COUNTRIES_SECTION.eyebrow}
          title={
            <>
              {COUNTRIES_SECTION.titleBefore}{" "}
              <span className="text-primary-light">{COUNTRIES_SECTION.titleAccent}</span>
            </>
          }
          description={COUNTRIES_SECTION.description}
        />

        <div className="relative mx-auto mt-16 max-w-300">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-1 bg-[linear-gradient(to_bottom,rgb(253_245_166/0.7),rgb(255_138_61/0.7))] md:left-1/2"
          />
          <ol className="space-y-8">
            {COUNTRIES.map((country, index) => (
              <Reveal key={country.title} delayMs={index * 60}>
                <li
                  className={`relative pl-12 md:w-1/2 md:pl-0 ${
                    country.side === "left"
                      ? "md:pr-16 md:text-left"
                      : "md:ml-auto md:pl-16 md:text-left"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 left-4 z-10 h-6 w-6 -translate-x-1/2 rounded-full bg-primary-light md:top-1/2 md:-translate-y-1/2 ${
                      country.side === "left"
                        ? "md:left-auto md:-right-3 md:translate-x-0"
                        : "md:-left-3 md:translate-x-0"
                    }`}
                  />
                  {/* Figma: 64px gradient connector from card to dot + gradient
                      bracket behind the card's centre-facing edge. */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 hidden h-px w-16 bg-[linear-gradient(to_right,#faf180,#ff8a3d)] opacity-70 md:block ${
                      country.side === "left" ? "right-0" : "left-0"
                    }`}
                  />
                  <article className="country-card relative rounded-2xl border border-transparent p-7 transition duration-300 hover:-translate-y-1">
                    <Bracket side={country.side} />
                    <h3 className="text-xl font-semibold text-primary-light">{country.title}</h3>
                    <p className="mt-3 text-sm leading-5.25 font-medium text-foreground/90">
                      {country.body}
                    </p>
                  </article>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delayMs={120} className="mx-auto mt-16 max-w-300">
          <div className="rounded-2xl bg-white/5 px-8 py-7 text-center light:bg-panel/80">
            <p className="mx-auto max-w-200 text-sm leading-5.25 font-medium text-foreground/90">
              {COUNTRIES_SECTION.summary}{" "}
              <span className="font-semibold text-primary-light">
                {COUNTRIES_SECTION.summaryAccent}
              </span>
            </p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {COUNTRIES_SECTION.flags.map((flag) => (
                <li key={flag.slug}>
                  <Image
                    src={flag.src}
                    alt={flag.alt}
                    title={flag.alt}
                    width={100}
                    height={58}
                    className="h-14.5 w-25 rounded-sm object-cover shadow-sm transition duration-300 hover:-translate-y-1"
                  />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
