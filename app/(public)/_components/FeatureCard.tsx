import Image from "next/image";
import type { Feature } from "../_config/sections";

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Inline fallbacks for Figma-exported icons still blocked by the Images API 429;
 *  swap `iconKind` back to "img" in _config once the exports land. */
function InlineIcon({ kind }: { kind: Feature["iconKind"] }) {
  const cls = "h-8 w-8 text-primary-light";
  switch (kind) {
    case "star":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
        </svg>
      );
    case "chart":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} {...STROKE}>
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" strokeWidth="2.2" />
        </svg>
      );
    case "rocket":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M12 2c3 2.2 4.5 5.3 4.5 9l3.5 3.5-4.7 1.2c-.7 1.6-1.9 3-3.3 4-1.4-1-2.6-2.4-3.3-4L4 14.5 7.5 11C7.5 7.3 9 4.2 12 2Zm0 6.5A1.8 1.8 0 1 0 12 12a1.8 1.8 0 0 0 0-3.5Z" />
        </svg>
      );
    case "code":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} {...STROKE}>
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
        </svg>
      );
    case "layers":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} {...STROKE}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 13 9 5 9-5" />
        </svg>
      );
    case "drip":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} {...STROKE}>
          <path d="M12 3c3.2 4 6 7.2 6 10.2A6 6 0 0 1 6 13.2C6 10.2 8.8 7 12 3Z" />
          <path d="M9.5 13.5a2.5 2.5 0 0 0 2 2.7" />
        </svg>
      );
    case "dollar":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} {...STROKE}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6.5v11M15 8.6c-.6-1-1.7-1.5-3-1.5-1.7 0-3 1-3 2.3 0 3 6 1.7 6 4.4 0 1.4-1.3 2.4-3 2.4-1.4 0-2.6-.7-3.1-1.8" />
        </svg>
      );
    case "wallet":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} {...STROKE}>
          <path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
          <path d="M4 10h16" />
          <circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "bolt":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" />
        </svg>
      );
    case "support":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} {...STROKE}>
          <path d="M4 13a8 8 0 0 1 16 0" />
          <rect x="2.5" y="13" width="4" height="6" rx="1.8" />
          <rect x="17.5" y="13" width="4" height="6" rx="1.8" />
          <path d="M19.5 19v1.5a2 2 0 0 1-2 2H13" />
        </svg>
      );
    case "refund":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} {...STROKE}>
          <path d="M3 12a9 9 0 1 0 2.6-6.3" />
          <path d="M3 4v5h5" />
        </svg>
      );
    case "globe":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} {...STROKE}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.6 2.6 3.9 5.7 3.9 9S14.6 18.4 12 21c-2.6-2.6-3.9-5.7-3.9-9S9.4 5.6 12 3Z" />
        </svg>
      );
    default:
      return null;
  }
}

/** Shared card for Key Features + Advantages grids (promoted on second use). */
export function FeatureCard({
  feature,
  variant = "plain",
}: {
  feature: Feature;
  variant?: "plain" | "gradient";
}) {
  return (
    <article
      className={`group h-full rounded-2xl border border-primary/35 p-7 transition hover:border-primary/70 ${
        variant === "gradient"
          ? "bg-linear-to-b from-[#171212] via-[#2b1a10] to-primary/25"
          : "bg-panel/90"
      }`}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-black/50">
        {feature.iconKind === "img" ? (
          <Image
            src={feature.iconSrc}
            alt=""
            width={96}
            height={96}
            className="h-11 w-11 object-contain"
          />
        ) : (
          <InlineIcon kind={feature.iconKind} />
        )}
      </div>
      <h3 className="mt-6 text-xl leading-7.5 font-semibold text-primary-light">{feature.title}</h3>
      <p className="mt-3 text-sm leading-5.25 font-medium text-white/75">{feature.body}</p>
      <a
        href={feature.linkHref}
        className="mt-5 inline-flex items-center gap-1.5 text-base font-semibold text-white transition hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
      >
        View More Services <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
