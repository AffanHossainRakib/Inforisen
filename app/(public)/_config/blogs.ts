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
  // Dark theme shows the Figma card renders (src); light theme shows the logo alone
  // on a light card. logoWidth = logo width as % of the card, from the Figma layout.
  payStationCards: [
    {
      src: "/figma/paystation-01.png",
      logo: "/figma/pay/visa.svg",
      alt: "Visa",
      logoWidth: 46.5,
      logoSize: [72, 40],
    },
    {
      src: "/figma/paystation-02.png",
      logo: "/figma/pay/mastercard.svg",
      alt: "Mastercard",
      logoWidth: 42.9,
      logoSize: [66, 40],
    },
    {
      src: "/figma/paystation-03.png",
      logo: "/figma/pay/amex.svg",
      alt: "American Express",
      logoWidth: 69.0,
      logoSize: [107, 30],
    },
    {
      src: "/figma/paystation-04.png",
      logo: "/figma/pay/unionpay.svg",
      alt: "UnionPay",
      logoWidth: 40.9,
      logoSize: [63, 40],
    },
    {
      src: "/figma/paystation-05.png",
      logo: "/figma/pay/bkash.svg",
      alt: "bKash",
      logoWidth: 58.1,
      logoSize: [90, 40],
    },
    {
      src: "/figma/paystation-06.png",
      logo: "/figma/pay/nagad.svg",
      alt: "Nagad",
      logoWidth: 58.4,
      logoSize: [90, 40],
    },
    {
      src: "/figma/paystation-07.png",
      logo: "/figma/pay/rocket.png",
      alt: "Rocket",
      logoWidth: 42.6,
      logoSize: [66, 40],
    },
    {
      src: "/figma/paystation-08.png",
      logo: "/figma/pay/upay.png",
      alt: "Upay",
      logoWidth: 35.7,
      logoSize: [55, 55],
    },
    {
      src: "/figma/paystation-09.png",
      logo: "/figma/pay/ok-wallet.png",
      alt: "OK Wallet",
      logoWidth: 49.2,
      logoSize: [76, 50],
    },
    {
      src: "/figma/paystation-10.png",
      logo: "/figma/pay/tap.png",
      alt: "Tap",
      logoWidth: 32.4,
      logoSize: [50, 50],
    },
    {
      src: "/figma/paystation-11.png",
      logo: "/figma/pay/islamic-wallet.png",
      alt: "Islamic Wallet",
      logoWidth: 45.3,
      logoSize: [70, 50],
    },
    {
      src: "/figma/paystation-12.png",
      logo: "/figma/pay/cellfin.png",
      alt: "Cellfin",
      logoWidth: 59.5,
      logoSize: [92, 45],
    },
    {
      src: "/figma/paystation-13.png",
      logo: "/figma/pay/mtb.png",
      alt: "MTB",
      logoWidth: 64.7,
      logoSize: [100, 25],
    },
    {
      src: "/figma/paystation-14.png",
      logo: "/figma/pay/citytouch.png",
      alt: "CityTouch",
      logoWidth: 38.8,
      logoSize: [60, 60],
    },
    {
      src: "/figma/paystation-15.png",
      logo: "/figma/pay/dmoney.png",
      alt: "Dmoney",
      logoWidth: 77.7,
      logoSize: [120, 25],
    },
    {
      src: "/figma/paystation-16.png",
      logo: "/figma/pay/mcash.png",
      alt: "mCash",
      logoWidth: 66.0,
      logoSize: [102, 40],
    },
  ],
  epsCards: [
    {
      src: "/figma/eps-01.png",
      logo: "/figma/pay/visa.svg",
      alt: "Visa",
      logoWidth: 40.4,
      logoSize: [72, 40],
    },
    {
      src: "/figma/eps-02.png",
      logo: "/figma/pay/mastercard.svg",
      alt: "Mastercard",
      logoWidth: 37.0,
      logoSize: [66, 40],
    },
    {
      src: "/figma/eps-03.png",
      logo: "/figma/pay/amex.svg",
      alt: "American Express",
      logoWidth: 60.0,
      logoSize: [107, 30],
    },
    {
      src: "/figma/eps-04.png",
      logo: "/figma/pay/dbbl-nexus.png",
      alt: "DBBL Nexus Pay",
      logoWidth: 44.9,
      logoSize: [80, 40],
    },
    {
      src: "/figma/eps-05.png",
      logo: "/figma/pay/unionpay.svg",
      alt: "UnionPay",
      logoWidth: 35.3,
      logoSize: [63, 40],
    },
    {
      src: "/figma/eps-06.png",
      logo: "/figma/pay/rocket.png",
      alt: "Rocket",
      logoWidth: 37.0,
      logoSize: [66, 40],
    },
    {
      src: "/figma/eps-07.png",
      logo: "/figma/pay/ok-wallet.png",
      alt: "OK Wallet",
      logoWidth: 42.6,
      logoSize: [76, 50],
    },
    {
      src: "/figma/eps-08.png",
      logo: "/figma/pay/bkash.svg",
      alt: "bKash",
      logoWidth: 50.5,
      logoSize: [90, 40],
    },
    {
      src: "/figma/eps-09.png",
      logo: "/figma/pay/tap.png",
      alt: "Tap",
      logoWidth: 28.0,
      logoSize: [50, 50],
    },
    {
      src: "/figma/eps-10.png",
      logo: "/figma/pay/meghna-pay.png",
      alt: "Meghna Pay",
      logoWidth: 44.9,
      logoSize: [80, 80],
    },
    {
      src: "/figma/eps-11.png",
      logo: "/figma/pay/nagad.svg",
      alt: "Nagad",
      logoWidth: 50.5,
      logoSize: [90, 40],
    },
    {
      src: "/figma/eps-12.png",
      logo: "/figma/pay/mcash.png",
      alt: "mCash",
      logoWidth: 57.2,
      logoSize: [102, 40],
    },
    {
      src: "/figma/eps-13.png",
      logo: "/figma/pay/upay.png",
      alt: "Upay",
      logoWidth: 30.8,
      logoSize: [55, 55],
    },
    {
      src: "/figma/eps-14.png",
      logo: "/figma/pay/cellfin.png",
      alt: "Cellfin",
      logoWidth: 51.6,
      logoSize: [92, 45],
    },
  ],
};
