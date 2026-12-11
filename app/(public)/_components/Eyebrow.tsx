import Image from "next/image";
import type { ReactNode } from "react";

/** Figma "tag" chip (#231F20 fill, 8px radius, 16/6 padding, Geist 12/600, 1.8px tracking),
 *  with the "sparkling" graphic stacked above it on every section except Hero and Intro. */
export function Eyebrow({
  children,
  sparkle = true,
  align = "start",
}: {
  children: ReactNode;
  sparkle?: boolean;
  align?: "start" | "center";
}) {
  return (
    <span
      className={`inline-flex flex-col gap-2 ${align === "center" ? "items-center" : "items-start"}`}
    >
      {sparkle ? <Image src="/figma/sparkle.svg" alt="" width={98} height={30} /> : null}
      <span className="rounded-lg border border-primary/50 bg-panel px-4 py-1.5 text-3 leading-[1.3] font-semibold tracking-[1.8px] text-primary-light">
        {children}
      </span>
    </span>
  );
}
