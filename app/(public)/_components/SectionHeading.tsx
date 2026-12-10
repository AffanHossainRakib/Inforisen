import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

/** Eyebrow pill + Geist Mono H2 + sub-copy, as repeated across Figma sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "text-center" : "text-left"}>
      <span className="inline-flex items-center gap-2 text-3 font-semibold tracking-[1.8px] text-primary-light uppercase">
        <span aria-hidden="true">✦</span>
        <span className="rounded-full border border-primary/40 bg-black/50 px-3 py-1">
          {eyebrow}
        </span>
        <span aria-hidden="true">✦</span>
      </span>
      <h2 className="mt-5 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-white">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-sm leading-5.25 font-medium text-muted ${centered ? "mx-auto max-w-200" : "max-w-150"}`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
