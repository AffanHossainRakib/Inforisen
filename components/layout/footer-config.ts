export const FOOTER = {
  brand: "Inforisen",
  blurb:
    "We are the World's best and cheapest wholesale SMM Panel services provider. All of our panels are cost-effective and genuine, with no bots or fake content.",
  followLabel: "Follow Us On Social Media",
  bgSrc: "/figma/footer-bg.png",
  socials: [
    { label: "Facebook", href: "#home", src: "/figma/social-facebook.png" },
    { label: "Instagram", href: "#home", src: "/figma/social-instagram.png" },
    { label: "LinkedIn", href: "#home", src: "/figma/social-linkedin.png" },
    { label: "X (Twitter)", href: "#home", src: "/figma/social-x.png" },
    { label: "TikTok", href: "#home", src: "/figma/social-tiktok.png" },
    { label: "Telegram", href: "#home", src: "/figma/social-telegram.png" },
  ],
  addressHeading: "Address",
  address: "Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh",
  emailHeading: "Email",
  email: "info@dummy.com",
  quickLinksHeading: "Quick Links",
  quickLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Sign Up", href: "#home" },
  ],
  helpHeading: "Help",
  helpLinks: [
    { label: "API", href: "#features" },
    { label: "Payment Method", href: "#payments" },
    { label: "Blog", href: "#blogs" },
    { label: "Tutorial Video", href: "#how" },
  ],
  servicesHeading: "Our Services",
  serviceLinks: [
    // The six visible in Figma (the other platform rows are hidden layers there).
    "Facebook SMM Panel",
    "Youtube SMM Channel",
    "TikTok SMM Channel",
    "X(Twitter) SMM Channel",
    "Telegram SMM Channel",
    "Spotify SMM Channel",
  ].map((label) => ({ label, href: "#services" })),
  areaHeading: "Service Area",
  areaLinks: [
    "SMM Panel BD",
    "SMM Panel UK",
    "SMM Panel India",
    "SMM Panel Indonesia",
    "SMM Panel Thailand",
    "SMM Panel Pakistan",
  ].map((label) => ({ label, href: "#countries" })),
  copyright:
    "© Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License (TRAD/CHTG/001212/2025)",
  legalLinks: [
    { label: "Privacy Policy", href: "#home" },
    { label: "Terms & Conditions", href: "#home" },
  ],
};
