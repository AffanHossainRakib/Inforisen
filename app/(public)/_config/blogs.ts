export const BLOGS_SECTION = {
  eyebrow: "Our Blogs",
  titleBefore: "Recently Posted",
  titleAccent: "Blog",
  // Verbatim Figma copy (it is FAQ text in the file) — flagged for user review.
  description:
    "This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results.",
  cta: { label: "View Our All Blog Post", href: "#blogs" },
};

export type BlogPost = {
  imageSrc: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    imageSrc: "/figma/blog-1.png",
    category: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
  },
  {
    imageSrc: "/figma/blog-2.png",
    category: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
  },
  {
    imageSrc: "/figma/blog-3.png",
    category: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
  },
];

export const PAYMENT_LOGOS = {
  payStationLabel: "Verified by",
  payStationName: "PayStation",
  epsLabel: "Pay With",
  payStationCards: Array.from({ length: 16 }, (_, i) => ({
    src: `/figma/paystation-${String(i + 1).padStart(2, "0")}.png`,
    alt: `PayStation accepted payment method ${i + 1}`,
  })),
  epsCards: Array.from({ length: 14 }, (_, i) => ({
    src: `/figma/eps-${String(i + 1).padStart(2, "0")}.png`,
    alt: `EPS accepted payment method ${i + 1}`,
  })),
};
