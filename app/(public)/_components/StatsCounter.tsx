"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { countUpValue, formatIndianGrouping } from "@/lib/format";
import { STATS, STATS_CTA, type Stat } from "../_config/hero";
import { Reveal } from "./Reveal";
import { StatIcon } from "./StatIcon";

const DURATION_MS = 1800;

function StatCard({ stat, progress }: { stat: Stat; progress: number }) {
  return (
    <li className="rounded-2xl border border-primary/35 bg-panel/85 px-4 py-8 text-center backdrop-blur">
      <span className="inline-flex text-primary-light">
        <StatIcon icon={stat.icon} />
      </span>
      <p className="mt-4 text-sm font-medium text-muted">{stat.label}</p>
      <p className="mt-1 text-7 font-semibold text-primary-light tabular-nums">
        {formatIndianGrouping(countUpValue(stat.target, progress))}
      </p>
    </li>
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
      <div ref={ref} className="container-x relative py-16">
        <Reveal>
          <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {STATS.slice(0, 4).map((stat) => (
              <StatCard key={stat.label} stat={stat} progress={progress} />
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap justify-center gap-5">
            {STATS.slice(4).map((stat) => (
              <div key={stat.label} className="w-[calc(50%-0.625rem)] max-w-90 lg:w-90">
                <StatCard stat={stat} progress={progress} />
              </div>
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
