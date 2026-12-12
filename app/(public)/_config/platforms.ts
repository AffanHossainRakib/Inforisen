export type Platform = {
  slug: string;
  label: string;
  iconSrc: string;
  panelArtSrc: string;
  panelTitle: string;
  panelBody: string;
  ctaLabel: string;
};

const adaptedBody = (label: string) =>
  `Use our ${label} SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on ${label}. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.`;

const platform = (slug: string, label: string, overrides: Partial<Platform> = {}): Platform => ({
  slug,
  label,
  iconSrc: `/figma/platform-icon-${slug}.png`,
  // Figma only draws the Facebook panel; the others show the tab's 3D icon, exported
  // full-size from its 3000px source image.
  panelArtSrc: `/figma/platform-art-${slug}.png`,
  panelTitle: `Best SMM Panel for ${label}`,
  panelBody: adaptedBody(label),
  ctaLabel: `Our ${label} Service`,
  ...overrides,
});

/** Figma SMM Panel Services tabs 1:9722. Facebook panel copy/art are exact from Figma;
 *  other panels follow the D3 adaptation (user-review flagged in 2-decisions). */
export const PLATFORMS: Platform[] = [
  platform("facebook", "Facebook", {
    panelArtSrc: "/figma/services-fb-art.png",
    panelBody:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
  }),
  platform("instagram", "Instagram"),
  platform("youtube", "YouTube"),
  platform("linkedin", "LinkedIn"),
  platform("x", "X (Twitter)"),
  platform("tiktok", "TikTok"),
  platform("telegram", "Telegram"),
  platform("spotify", "Spotify"),
  platform("soundcloud", "Sound Cloud"),
  platform("threads", "Threads"),
  platform("discord", "Discord"),
  platform("traffic", "Traffic"),
  platform("shopee", "Shopee"),
];

export const SERVICES_SECTION = {
  eyebrow: "SMM Panel Services",
  titleBefore: "Our Affordable",
  titleAccent: "SMM Panel Services",
  titleAfter: "for Your Brand Success",
  description:
    "Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing.",
  bgSrc: "/figma/services-bg-grey-v2.png",
  panelBgSrc: "/figma/services-panel-bg.png",
  viewMoreCta: { label: "View More Services & Prices", href: "#services" },
};
