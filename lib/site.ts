/** Site-wide constants for metadata, robots and sitemap. */
export const SITE = {
  name: "Inforisen",
  title: "Inforisen — World's Best and Cheapest SMM Panel Services Provider",
  description:
    "Grow on Instagram, TikTok, YouTube, Facebook and more with Inforisen: 4,562+ SMM services across 12 platforms, 2.4M+ orders delivered, prices from $0.01/1K and orders that start in 1 minute.",
  // Vercel sets VERCEL_PROJECT_PRODUCTION_URL (host only) on every deployment; set
  // NEXT_PUBLIC_SITE_URL to override it, e.g. with a custom domain.
  url: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
};
