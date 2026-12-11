"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { countUpValue, formatIndianGrouping } from "@/lib/format";
import { STATS, STATS_CTA, type Stat } from "../_config/hero";
import { Reveal } from "./Reveal";

const DURATION_MS = 1800;

/** Figma card 1:9618: 327×186, 12px radius, diagonal panel→orange gradient; every second
 *  card is mirrored (orange corner bottom-left instead of bottom-right). */
function StatCard({
  stat,
  progress,
  mirrored,
}: {
  stat: Stat;
  progress: number;
  mirrored: boolean;
}) {
  return (
    <div
      className="h-full rounded-xl border border-primary/20 px-4 py-7 text-center shadow-lg transition duration-300 hover:-translate-y-1 hover:border-primary/50"
      style={{
        background: `linear-gradient(${mirrored ? 217 : 143}deg, var(--panel) 15%, var(--card-from) 77%, var(--primary) 135%)`,
      }}
    >
      <Image src={stat.iconSrc} alt="" width={50} height={50} className="mx-auto h-12.5 w-auto" />
      <p className="mt-5 text-sm font-medium text-muted">{stat.label}</p>
      <p className="mt-1 text-7 font-semibold text-primary-light tabular-nums">
        {formatIndianGrouping(countUpValue(stat.target, progress))}
      </p>
    </div>
  );
}

/** Figma Counter 1:9610 — six stat cards + Starting Prices. Counts up when scrolled into view. */
export function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) {
          setProgress(1);
          return;
        }
        const start = performance.now();
        const tick = (now: number) => {
          const value = Math.min(1, (now - start) / DURATION_MS);
          setProgress(value);
          if (value < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="flare pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-1/3"
      />
      <div
        aria-hidden="true"
        className="flare pointer-events-none absolute inset-y-0 right-0 w-1/2 translate-x-1/3"
      />
      <div ref={ref} className="container-x relative py-16 lg:pt-[134px] lg:pb-5">
        <Reveal>
          <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {STATS.slice(0, 4).map((stat, index) => (
              <li key={stat.label}>
                <StatCard stat={stat} progress={progress} mirrored={index % 2 === 1} />
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap justify-center gap-5">
            {STATS.slice(4).map((stat, index) => (
              <li key={stat.label} className="w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]">
                <StatCard stat={stat} progress={progress} mirrored={index % 2 === 1} />
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Button href={STATS_CTA.href}>
              {STATS_CTA.label} <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
