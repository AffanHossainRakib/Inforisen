import Image from "next/image";
import { FOOTER } from "./footer-config";

function LinkList({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={heading}>
      <h3 className="text-lg font-semibold text-primary-light">{heading}</h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-base text-foreground/80 transition hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Figma Footer-Dark 1:12369 (finalised in Cycle 18): flare background, link
 *  columns, social buttons, copyright bar, giant outlined wordmark. */
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-foreground/10 bg-background">
      {/* Figma flare 1:12370 (70% opacity): near-black with a warm white→gold→orange glow
          rising from the bottom centre behind the wordmark. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70 light:opacity-40"
        style={{
          background:
            "radial-gradient(30% 20% at 50% 100%, #fff7ed 0%, #ffebd4 18%, rgb(255 138 61 / 0.55) 50%, transparent 100%), radial-gradient(75% 60% at 50% 100%, rgb(255 138 61 / 0.25), transparent 80%), radial-gradient(120% 100% at 50% 100%, rgb(255 138 61 / 0.1), transparent 90%)",
        }}
      />

      <div className="container-x relative pt-20 lg:pt-[143px]">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            {/* Figma logo 1:12514: outlined wordmark, cream→orange stroke, orange glow. */}
            <Image
              src="/figma/footer-logo.svg"
              alt={FOOTER.brand}
              width={275}
              height={48}
              className="drop-shadow-[0_0_2px_#ff8a3d] light:brightness-[.4] light:saturate-200"
            />
            <p className="mt-4 max-w-120 text-sm leading-5.25 text-foreground/85">{FOOTER.blurb}</p>
          </div>
          <div>
            <p className="text-lg font-medium text-primary-light">{FOOTER.followLabel}</p>
            <ul className="mt-4 flex gap-3">
              {FOOTER.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/50 bg-background/60 transition hover:border-primary focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <Image src={social.src} alt="" width={20} height={20} className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-primary/60 pt-12 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h3 className="text-lg font-semibold text-primary-light">{FOOTER.addressHeading}</h3>
            <address className="mt-5 text-base leading-6 text-foreground/80 not-italic">
              {FOOTER.address}
            </address>
            <h3 className="mt-7 text-lg font-semibold text-primary-light">{FOOTER.emailHeading}</h3>
            <a
              href={`mailto:${FOOTER.email}`}
              className="mt-3 inline-block text-base text-foreground/80 transition hover:text-primary-light"
            >
              {FOOTER.email}
            </a>
          </div>
          <LinkList heading={FOOTER.quickLinksHeading} links={FOOTER.quickLinks} />
          <LinkList heading={FOOTER.helpHeading} links={FOOTER.helpLinks} />
          <LinkList heading={FOOTER.servicesHeading} links={FOOTER.serviceLinks} />
          <LinkList heading={FOOTER.areaHeading} links={FOOTER.areaLinks} />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-7 pb-10 text-sm text-foreground/70">
          <p>{FOOTER.copyright}</p>
          <p className="flex gap-6">
            {FOOTER.legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
              >
                {link.label}
              </a>
            ))}
          </p>
        </div>
      </div>

      {/* Figma 1:12466 (1920×364): glowing outlined wordmark with six 40px glass bands over
          its lower part. Positions are % of the Figma group so it scales with width. */}
      <div aria-hidden="true" className="relative mt-12 aspect-1920/364 w-full select-none">
        <Image
          src="/figma/footer-wordmark.svg"
          alt=""
          width={1095}
          height={191}
          className="absolute top-0 left-[21.5%] w-[57%] opacity-70 drop-shadow-[0_0_8px_#ff8a3d] light:opacity-100 light:brightness-[.4] light:saturate-200"
        />
        <div className="absolute inset-x-0 top-[34%] bottom-0 bg-[repeating-linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_10%,transparent)_0_1px,color-mix(in_srgb,var(--foreground)_3%,transparent)_1px_16.666%)] backdrop-blur-[2px]" />
      </div>
    </footer>
  );
}
