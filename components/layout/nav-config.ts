export type NavItem = {
  label: string;
  href: string;
};

/** Header nav (Figma Header 1:12111). Hrefs point at landing sections; retargeted in each section's cycle. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#story" },
  { label: "Contact Us", href: "#faq" },
  { label: "Blog", href: "#blogs" },
];
