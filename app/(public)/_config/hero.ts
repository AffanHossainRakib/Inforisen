export const HERO = {
  badge: "World's #1 SMM PANEL",
  titleBefore: "World's Best and",
  titleAccent: "Cheapest SMM Panel",
  titleAfter: "Services Provider",
  support:
    "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.",
  offer: "Special Offer: Deposit $100 and get a 5% Bonus instantly.",
  primaryCta: { label: "Sign In", href: "#home" },
  secondaryCta: { label: "Create An Account", href: "#home" },
  artSrc: "/figma/hero-art.png",
  artAlt: "Inforisen growth visuals with social platform icons",
  bgSrc: "/figma/hero-bg.png",
};

export const INTRO = {
  eyebrow: "Global Leader in SMM",
  headingAccent: "#1 Global Growth Platform™",
  heading: "Join us today, and let's take your social media expertise to the next level!",
  body: "We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and pricing that actually leaves room for profit.",
  cta: { label: "Get In Touch", href: "#faq" },
};

export type Stat = {
  label: string;
  target: number;
  iconSrc: string;
};

export const STATS: Stat[] = [
  {
    label: "Total Active Users",
    target: 13485,
    iconSrc: "/figma/stat-users.svg",
  },
  {
    label: "Total Services",
    target: 4298,
    iconSrc: "/figma/stat-services.svg",
  },
  { label: "Total Users", target: 13590, iconSrc: "/figma/stat-user.svg" },
  { label: "Total Orders", target: 1390199, iconSrc: "/figma/stat-orders.svg" },
  {
    label: "Total Completed Orders",
    target: 1109869,
    iconSrc: "/figma/stat-completed.svg",
  },
  { label: "Total Ticket", target: 10561, iconSrc: "/figma/stat-ticket.svg" },
];

export const STATS_CTA = { label: "Starting Prices", href: "#services" };
