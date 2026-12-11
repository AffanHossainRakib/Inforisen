import Image from "next/image";
import { COUNTRIES, COUNTRIES_SECTION } from "../_config/feedback";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Figma Best SMM Panel Provider By Countries 1:11584 — alternating timeline cards. */
export function CountriesTimeline() {
  return (
    <section id="countries" className="relative overflow-hidden bg-background">
      {/* Figma bg 1:11585 is a radial gradient (orange 30% → clear → orange 30%), not an image. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(farthest-corner_at_100%_99%,rgb(255_138_61/0.3),transparent_50%,rgb(255_138_61/0.3))]"
      />
      <div className="container-x relative py-24 lg:pt-[86px] lg:pb-[103px]">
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
            className="absolute top-0 bottom-0 left-4 w-0.5 bg-linear-to-b from-transparent via-primary to-transparent md:left-1/2"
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
                    className={`absolute top-8 left-4 z-10 h-6 w-6 -translate-x-1/2 rounded-full border-2 border-background bg-primary-light shadow-sm md:top-1/2 md:-translate-y-1/2 ${
                      country.side === "left"
                        ? "md:left-auto md:-right-3 md:translate-x-0"
                        : "md:-left-3 md:translate-x-0"
                    }`}
                  />
                  {/* Figma: dotted connector from card to dot + orange bracket behind the card. */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 hidden w-16 border-t-2 border-dotted border-primary-light/80 md:block ${
                      country.side === "left" ? "right-0" : "left-0"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute -inset-y-3 hidden w-1/3 border-y-2 border-primary-light md:block ${
                      country.side === "left"
                        ? "right-12 rounded-r-3xl border-r-2"
                        : "left-12 rounded-l-3xl border-l-2"
                    }`}
                  />
                  <article className="relative rounded-2xl border border-primary-light/60 bg-white/5 p-7 light:bg-panel/80 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-primary">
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
          <div className="rounded-2xl border border-foreground/20 bg-foreground/10 px-8 py-7 text-center backdrop-blur-md">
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
