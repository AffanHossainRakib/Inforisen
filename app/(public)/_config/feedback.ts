export const TESTIMONIALS_SECTION = {
  eyebrow: "Testimonial",
  titleLine1: "Client feedback on our",
  titleLine2: "Cheap SMM Panel Services",
  description:
    "Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients.",
};

const QUOTE =
  "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!";

/** Figma Client Feedback 1:11445 — quote/author pairs repeat (Emily, Zin Min Khant ×2); cards 3–4 use different photos. */
export const TESTIMONIALS = [
  {
    id: "emily-1",
    quote: QUOTE,
    name: "Emily",
    role: "Social Media Influencer",
    avatarSrc: "/figma/avatar-emily.png",
  },
  {
    id: "zin-1",
    quote: QUOTE,
    name: "Zin Min Khant",
    role: "Business Owner",
    avatarSrc: "/figma/avatar-zin.png",
  },
  {
    id: "emily-2",
    quote: QUOTE,
    name: "Emily",
    role: "Social Media Influencer",
    avatarSrc: "/figma/avatar-3.png",
  },
  {
    id: "zin-2",
    quote: QUOTE,
    name: "Zin Min Khant",
    role: "Business Owner",
    avatarSrc: "/figma/avatar-4.png",
  },
  {
    id: "emily-3",
    quote: QUOTE,
    name: "Emily",
    role: "Social Media Influencer",
    avatarSrc: "/figma/avatar-emily.png",
  },
  {
    id: "zin-3",
    quote: QUOTE,
    name: "Zin Min Khant",
    role: "Business Owner",
    avatarSrc: "/figma/avatar-zin.png",
  },
  {
    id: "emily-4",
    quote: QUOTE,
    name: "Emily",
    role: "Social Media Influencer",
    avatarSrc: "/figma/avatar-3.png",
  },
  {
    id: "zin-4",
    quote: QUOTE,
    name: "Zin Min Khant",
    role: "Business Owner",
    avatarSrc: "/figma/avatar-4.png",
  },
];

export const COUNTRIES_SECTION = {
  eyebrow: "SMM Panel Provider",
  titleBefore: "Best SMM Panel Provider",
  titleAccent: "By Countries",
  description:
    "The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions",
  summary:
    "These providers excel in their respective countries by offering tailored solutions, understanding local dynamics, and delivering results that meet the unique needs of businesses and individuals in the",
  summaryAccent: "UK, USA, India, and Bangladesh.",
  flags: [
    { slug: "usa", src: "/figma/flag-usa.png", alt: "USA flag" },
    { slug: "india", src: "/figma/flag-india.png", alt: "India flag" },
    { slug: "bd", src: "/figma/flag-bd.png", alt: "Bangladesh flag" },
    { slug: "uk", src: "/figma/flag-uk.png", alt: "England flag" },
  ],
};

export type Country = {
  title: string;
  body: string;
  side: "left" | "right";
};

/** Visual order from Figma render 1:11584 (USA, India, Bangladesh, UK).
 *  USA/UK bodies reproduced verbatim, including the missing subject in the file. */
export const COUNTRIES: Country[] = [
  {
    title: "Best SMM Panel in the USA",
    body: "YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
    side: "left",
  },
  {
    title: "Best SMM Panel in India",
    body: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    side: "right",
  },
  {
    title: "Best SMM Panel in Bangladesh",
    body: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    side: "left",
  },
  {
    title: "Best SMM Panel in the UK",
    body: "Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    side: "right",
  },
];

export const FAQ_SECTION = {
  eyebrow: "Frequently Asked Question",
  titleLine1: "Most Asked Questions",
  titleLine2: "On Our SMM Panel",
  body: "See our replies to some of the most asked questions about SMM panels.",
  cta: { label: "Contact Us", href: "#home" },
  bgSrc: "/figma/faq-bg.jpg",
};

/** Q1 answer verbatim from Figma (1:11671). Q2–Q7 titles are Figma's; answers
 *  written in the same voice (D2) — flagged for user edit in 2-decisions. */
export const FAQ_ITEMS = [
  {
    title: "What is an SMM panel?",
    body: "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    title: "Is my account safe? Do you need my password?",
    body: "Yes, your account is safe, and we never need your password. Orders only need your public username or post link, we never ask for your password or bank details, and payments run through verified Pay Station and EPS gateways.",
  },
  {
    title: "How fast does delivery start?",
    body: "Most orders start within 1 minute of placement. Small orders often begin immediately, and every service page lists its own delivery speed upfront so you always know what to expect before ordering.",
  },
  {
    title: "Do you offer refills?",
    body: "Many services include automatic refills for drops within the refill period shown on the service page. If a refill is available for your order, it is processed automatically — no ticket or manual setup needed.",
  },
  {
    title: "Can I get a refund?",
    body: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund credited to your panel balance within 12 hours, no exceptions and no fine print.",
  },
  {
    title: "What is drip feed delivery?",
    body: "Our panel automatically detects larger orders and delivers them gradually instead of all at once, spreading delivery over time so growth looks natural and avoids sudden spikes. It is enabled automatically on most services with no manual setup.",
  },
  {
    title: "What is the minimum order?",
    body: "Every service starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending before scaling up to bulk or wholesale orders.",
  },
];
