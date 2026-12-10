import Image from "next/image";
import { COUNTRIES, COUNTRIES_SECTION } from "../_config/feedback";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** CSS flag fallbacks until Figma flag exports land (Images API 429). */
const FLAG_STYLES: Record<string, string> = {
  usa: "linear-gradient(#3c3b6e, #3c3b6e) left top / 42% 54% no-repeat, repeating-linear-gradient(to bottom, #b22234 0 4px, #fff 4px 8px)",
  india:
    "radial-gradient(circle at 50% 50%, #000080 0 3px, transparent 4px), linear-gradient(to bottom, #f4900c 0 33%, #fff 33% 66%, #138808 66%)",
  bd: "radial-gradient(circle at 45% 50%, #f42a41 0 11px, transparent 12px), linear-gradient(#006a4e, #006a4e)",
  uk: "linear-gradient(to right, transparent 42%, #ce1124 42% 58%, transparent 58%), linear-gradient(to bottom, transparent 42%, #ce1124 42% 58%, transparent 58%), linear-gradient(#fff, #fff)",
};

/** Figma Best SMM Panel Provider By Countries 1:11584 — alternating timeline cards. */
export function CountriesTimeline() {
  return (
    <section id="countries" className="relative overflow-hidden">
      <Image src={COUNTRIES_SECTION.bgSrc} alt="" fill sizes="1920px" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
      <div className="container-x relative py-24">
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
                    className={`absolute top-8 left-4 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-black bg-primary shadow-sm ${
                      country.side === "left"
                        ? "md:left-auto md:-right-2 md:translate-x-0"
                        : "md:-left-2 md:translate-x-0"
                    }`}
                  />
                  <article className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-md transition hover:border-primary/60">
                    <h3 className="text-xl font-semibold text-primary-light">{country.title}</h3>
                    <p className="mt-3 text-sm leading-5.25 font-medium text-white/90">
                      {country.body}
                    </p>
                  </article>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delayMs={120} className="mx-auto mt-16 max-w-300">
          <div className="rounded-2xl border border-white/20 bg-white/10 px-8 py-7 text-center backdrop-blur-md">
            <p className="mx-auto max-w-200 text-sm leading-5.25 font-medium text-white/90">
              {COUNTRIES_SECTION.summary}
            </p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {COUNTRIES_SECTION.flags.map((flag) => (
                <li key={flag.slug}>
                  <span
                    role="img"
                    aria-label={flag.alt}
                    title={flag.alt}
                    className="block h-10 w-18 rounded-xs shadow-sm"
                    style={{ background: FLAG_STYLES[flag.slug] }}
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
