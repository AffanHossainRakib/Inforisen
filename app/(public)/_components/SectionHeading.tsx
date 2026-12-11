import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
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
      <Eyebrow align={centered ? "center" : "start"}>{eyebrow}</Eyebrow>
      <h2 className="mt-2 font-mono text-7 leading-[1.4] font-medium tracking-[-1.12px] text-foreground">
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
