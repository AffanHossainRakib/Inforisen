export const HOW_IT_WORKS = {
  eyebrow: "How does SMM Panel Work?",
  titleLine1: "Want to start placing orders on our panel?",
  titleLine2: "Follow these easy steps.",
  mapSrc: "/figma/how-world-map.svg",
  cta: { label: "Get Started", href: "#home" },
};

export type Step = {
  numeral: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  primary: boolean;
};

/** Figma How to Use cards I–V (1:10554). The file's 6th text step ("Order and unwind")
 *  has no laid-out card — D6: five visible steps only. */
export const STEPS: Step[] = [
  {
    numeral: "I",
    title: "Sign Up",
    body: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    ctaLabel: "Sign Up Now",
    ctaHref: "#home",
    primary: true,
  },
  {
    numeral: "II",
    title: "Add Funds",
    body: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    ctaLabel: "Check Payment Methods",
    ctaHref: "#payments",
    primary: false,
  },
  {
    numeral: "III",
    title: "Browse Our Services",
    body: "4,562+ services across 12 platforms — find the right service for your campaign.",
    ctaLabel: "Check Our Service",
    ctaHref: "#services",
    primary: false,
  },
  {
    numeral: "IV",
    title: "Place Your Order",
    body: "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    ctaLabel: "Sign Up Now",
    ctaHref: "#home",
    primary: true,
  },
  {
    numeral: "V",
    title: "Get Result",
    body: "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    ctaLabel: "Sign Up Now",
    ctaHref: "#home",
    primary: true,
  },
];

export const PAYMENT_METHODS = {
  eyebrow: "Payment Methods",
  titleAccent: "10+ Payment Methods Available",
  titleRest: "For International User and Local Users",
  body: "Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every transaction is verified through Pay Station and EPS gateways.",
  cta: { label: "Create An Account", href: "#home" },
  orbitSrc: "/figma/payment-orbit.png",
  orbitAlt:
    "Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Upay and Nexus Pay payment logos arranged in orbit rings",
};

export type Feature = {
  iconSrc: string;
  iconKind:
    | "img"
    | "star"
    | "chart"
    | "rocket"
    | "code"
    | "layers"
    | "drip"
    | "dollar"
    | "wallet"
    | "bolt"
    | "support"
    | "refund"
    | "globe";
  title: string;
  body: string;
  linkHref: string;
};

export const KEY_FEATURES_INTRO = {
  eyebrow: "Key Features",
  titleBefore: "Key Features of",
  titleAccent: "Our SMM Panel",
  description:
    "From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run.",
};

export const KEY_FEATURES: Feature[] = [
  {
    iconSrc: "/figma/feature-api.png",
    iconKind: "code",
    title: "API Integration",
    body: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
    linkHref: "#features",
  },
  {
    iconSrc: "/figma/feature-mass-order.png",
    iconKind: "layers",
    title: "Mass Order",
    body: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
    linkHref: "#features",
  },
  {
    iconSrc: "/figma/feature-drip-feed.png",
    iconKind: "drip",
    title: "Drip Feed System",
    body: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
    linkHref: "#features",
  },
];

export const STORY = {
  eyebrow: "SMM Panel Services Provider",
  titleBefore: "The Story Behind",
  titleAccent: "Inforisen",
  paragraphs: [
    "Inforisen started in 2020 after our founder experienced overpriced panels, frequent scams, slow delivery, and poor refunds firsthand. So we built what the market was missing.",
    "Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We never ask for your password or bank details. Our Trade License is publicly listed, and every transaction runs through verified payment gateways.",
    "We exist because resellers, creators, and businesses deserve a panel they can actually trust.",
  ],
  cta: { label: "Sign Up for Free", href: "#home" },
  artSrc: "/figma/story-art.png",
  artAlt: "Inforisen story illustration",
};

export const ADVANTAGES_INTRO = {
  eyebrow: "The key Power",
  titleBefore: "Advantages of Using",
  titleAccent: "Our Top SMM Panels Services",
  description:
    "Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption.",
  cta: { label: "Buy Now", href: "#services" },
};

export const ADVANTAGES: Feature[] = [
  {
    iconSrc: "",
    iconKind: "star",
    title: "High-Quality Engagements",
    body: "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
    linkHref: "#services",
  },
  {
    iconSrc: "",
    iconKind: "chart",
    title: "Wide Range of Services",
    body: "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
    linkHref: "#services",
  },
  {
    iconSrc: "",
    iconKind: "rocket",
    title: "User-Friendly Dashboard",
    body: "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance",
    linkHref: "#services",
  },
  {
    iconSrc: "/figma/adv-cost.png",
    iconKind: "dollar",
    title: "Cost-Effective SMM Services  (From $0.01)",
    body: "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
    linkHref: "#services",
  },
  {
    iconSrc: "/figma/adv-payment.png",
    iconKind: "wallet",
    title: "10+ methods Payment Systems",
    body: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
    linkHref: "#payments",
  },
  {
    iconSrc: "/figma/adv-orders.png",
    iconKind: "bolt",
    title: "Orders start in 1 minute",
    body: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
    linkHref: "#services",
  },
  {
    iconSrc: "/figma/adv-support.png",
    iconKind: "support",
    title: "Avg response under 5 minutes (24/7 Support)",
    body: "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
    linkHref: "#faq",
  },
  {
    iconSrc: "/figma/adv-refund.png",
    iconKind: "refund",
    title: "Refund Opportunity",
    body: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
    linkHref: "#faq",
  },
  {
    iconSrc: "/figma/adv-country.png",
    iconKind: "globe",
    title: "Country-Specific Services",
    body: "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
    linkHref: "#countries",
  },
];
