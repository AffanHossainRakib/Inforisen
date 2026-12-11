"use client";

import { useId, useState } from "react";
import { toggleSingleOpen } from "@/lib/accordion";

export type AccordionItem = {
  title: string;
  body: string;
};

/**
 * Single-open accordion matching the Figma FAQ / Who-Can-Benefit pattern:
 * open item is an orange-gradient block, closed items are bordered rows.
 */
export function Accordion({
  items,
  idPrefix,
  defaultOpenIndex = 0,
}: {
  items: AccordionItem[];
  idPrefix: string;
  defaultOpenIndex?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <div className="w-full">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${baseId}-${idPrefix}-button-${index}`;
        const panelId = `${baseId}-${idPrefix}-panel-${index}`;
        return (
          <div
            key={item.title}
            className={open ? "mt-3 first:mt-0" : "border-b border-foreground/12"}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex((current) => toggleSingleOpen(current, index))}
                className={`flex w-full items-center justify-between gap-4 text-left transition focus-visible:outline-2 focus-visible:outline-primary ${
                  open
                    ? "rounded-t-2xl bg-linear-to-r from-primary-light to-primary-deep px-6 pt-5 pb-3 text-xl font-semibold text-white"
                    : "px-6 py-5 text-xl font-semibold text-foreground hover:text-primary-light"
                }`}
              >
                {item.title}
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                    open
                      ? "bg-white text-primary-deep"
                      : "bg-linear-to-b from-primary-light to-primary-deep text-white"
                  }`}
                >
                  {open ? "−" : "+"}
                </span>
              </button>
            </h3>
            {open ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="rounded-b-2xl bg-linear-to-r from-primary-light to-primary-deep px-6 pb-6"
              >
                <p className="max-w-150 text-sm leading-5.25 font-medium text-white/95">
                  {item.body}
                </p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
