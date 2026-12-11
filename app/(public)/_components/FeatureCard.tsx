import Image from "next/image";
import type { Feature } from "../_config/sections";

/** Shared card for Key Features + Advantages grids (promoted on second use). */
export function FeatureCard({
  feature,
  variant = "plain",
}: {
  feature: Feature;
  /** "gradient-up" = Figma middle-column cards, orange at the top instead of the bottom. */
  variant?: "plain" | "gradient" | "gradient-up";
}) {
  return (
    <article
      className={`group h-full rounded-2xl border border-primary/35 p-7 transition hover:border-primary/70 ${
        variant === "plain"
          ? "bg-panel/90"
          : `${variant === "gradient" ? "bg-linear-to-b" : "bg-linear-to-t"} from-card-from via-card-via to-primary/25`
      }`}
    >
      <div
        className={`flex h-20 w-20 items-center justify-center rounded-2xl transition duration-300 group-hover:-translate-y-1 ${
          variant === "plain"
            ? "border-4 border-primary/50 bg-panel"
            : "border border-foreground/10 bg-background/50 group-hover:border-primary/50"
        }`}
      >
        {/* Figma: 3D PNG icons sit at 60px, flat vector (SVG) icons at 36px in an 80px box. */}
        <Image
          src={feature.iconSrc}
          alt=""
          width={60}
          height={60}
          className={`object-contain ${feature.iconSrc.endsWith(".svg") ? "h-9 w-9" : "h-15 w-15"}`}
        />
      </div>
      <h3 className="mt-6 text-xl leading-7.5 font-semibold text-primary-light">{feature.title}</h3>
      <p className="mt-3 text-sm leading-5.25 font-medium text-foreground/75">{feature.body}</p>
      <a
        href={feature.linkHref}
        className="mt-5 inline-flex items-center gap-1.5 text-base font-semibold text-primary-light transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
      >
        View More Services <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
