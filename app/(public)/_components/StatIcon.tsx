import type { Stat } from "../_config/hero";

export function StatIcon({ icon }: { icon: Stat["icon"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-9 w-9",
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };
  switch (icon) {
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3.5 19c.8-2.8 2.9-4.2 5.5-4.2s4.7 1.4 5.5 4.2" />
          <circle cx="17" cy="9" r="2.6" />
          <path d="M16 14.9c2 .2 3.6 1.4 4.3 3.6" />
        </svg>
      );
    case "gear":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" />
        </svg>
      );
    case "user-check":
      return (
        <svg {...common}>
          <circle cx="10" cy="8" r="3.4" />
          <path d="M4 20c.8-3.2 3.1-5 6-5 1.2 0 2.4.3 3.3.9" />
          <path d="m14.5 15.5 2 2 4-4.2" />
        </svg>
      );
    case "clipboard":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4.5h6M9 10h6M9 14h6M9 18h4" />
        </svg>
      );
    case "package":
      return (
        <svg {...common}>
          <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
          <path d="M4 7l8 4 8-4M12 11v10" />
        </svg>
      );
    case "ticket":
      return (
        <svg {...common}>
          <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5V8Z" />
          <path d="M13 6v12" strokeDasharray="2 2.5" />
        </svg>
      );
  }
}
