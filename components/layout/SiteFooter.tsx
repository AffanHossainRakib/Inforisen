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
              className="text-base text-white/80 transition hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Inline social glyphs until Figma social icon exports land (Images API 429);
 *  swap for the exported PNGs in footer-config once downloaded. */
function SocialIcon({ label }: { label: string }) {
  const cls = "h-5 w-5 text-primary-light";
  switch (label) {
    case "Facebook":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M14 8h3V4.5h-3c-2.2 0-4 1.8-4 4V11H7v3.5h3V21h3.5v-6.5h3l.5-3.5h-3.5V8.7c0-.4.3-.7.5-.7Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M4.5 8.5H8V20H4.5V8.5ZM6.2 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4.3 4.5h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5V20h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V20h-3.7V8.5Z" />
        </svg>
      );
    case "X (Twitter)":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.3L5.6 21h-3l7.1-8.1L2.4 3h6.3l4.3 5.7L17.8 3Zm-1.1 16h1.7L7.9 4.7H6L16.7 19Z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M16.5 3c.4 2.3 1.9 3.9 4.2 4.1v3c-1.6 0-3-.5-4.2-1.3v6.6c0 3.4-2.4 5.6-5.7 5.6A5.4 5.4 0 0 1 5.4 15c0-3.3 2.7-5.6 6.2-5.3v3.1c-1.7-.3-3.1.8-3.1 2.3 0 1.3 1 2.3 2.2 2.3 1.4 0 2.4-1 2.4-2.8V3h3.4Z" />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M21.9 3.4 2.8 10.7c-.9.4-.9 1.6.1 1.9l4.7 1.5 1.8 5.6c.3.9 1.4 1.2 2.1.5l2.4-2.3 4.5 3.3c.8.6 2 .2 2.2-.8l1.7-15.9c.1-.9-.7-1.5-1.4-1.1Zm-1.7 2.6-11 9.4-4.1-1.3 15.1-5.7v-.4Z" />
        </svg>
      );
  }
}

/** Figma Footer-Dark 1:12369 (finalised in Cycle 18): flare background, link
 *  columns, social buttons, copyright bar, giant outlined wordmark. */
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <Image
        src={FOOTER.bgSrc}
        alt=""
        fill
        sizes="1920px"
        className="object-cover object-top opacity-90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-black/80 via-black/35 to-black/85"
      />

      <div className="container-x relative pt-20">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="font-display text-4xl text-primary-light">{FOOTER.brand}</p>
            <p className="mt-4 max-w-120 text-sm leading-5.25 text-white/85">{FOOTER.blurb}</p>
          </div>
          <div>
            <p className="text-lg font-medium text-primary-light">{FOOTER.followLabel}</p>
            <ul className="mt-4 flex gap-3">
              {FOOTER.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/50 bg-black/60 transition hover:border-primary focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <SocialIcon label={social.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-primary/30 pt-12 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h3 className="text-lg font-semibold text-primary-light">{FOOTER.addressHeading}</h3>
            <address className="mt-5 text-base leading-6 text-white/80 not-italic">
              {FOOTER.address}
            </address>
            <h3 className="mt-7 text-lg font-semibold text-primary-light">{FOOTER.emailHeading}</h3>
            <a
              href={`mailto:${FOOTER.email}`}
              className="mt-3 inline-block text-base text-white/80 transition hover:text-primary-light"
            >
              {FOOTER.email}
            </a>
          </div>
          <LinkList heading={FOOTER.quickLinksHeading} links={FOOTER.quickLinks} />
          <LinkList heading={FOOTER.helpHeading} links={FOOTER.helpLinks} />
          <LinkList heading={FOOTER.servicesHeading} links={FOOTER.serviceLinks} />
          <LinkList heading={FOOTER.areaHeading} links={FOOTER.areaLinks} />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7 pb-10 text-sm text-white/70">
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

      <p
        aria-hidden="true"
        className="relative mb-[-0.23em] text-center font-display text-44 leading-none text-transparent select-none"
        style={{ WebkitTextStroke: "2px rgb(255 119 0 / 0.55)" }}
      >
        {FOOTER.brand}
      </p>
    </footer>
  );
}
