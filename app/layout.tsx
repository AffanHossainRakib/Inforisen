import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter, Poetsen_One } from "next/font/google";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { SITE } from "@/lib/site";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500"],
});

const poetsenOne = Poetsen_One({
  variable: "--font-poetsen-one",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

// Icons, the Open Graph image and the manifest come from the app/ file conventions
// (icon.svg, favicon.ico, apple-icon.png, opengraph-image.png, manifest.ts).
export const metadata: Metadata = {
  metadataBase: SITE.url,
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "SMM panel",
    "cheapest SMM panel",
    "social media marketing",
    "Instagram followers",
    "TikTok views",
    "YouTube views",
    "child panel",
    "SMM panel Bangladesh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  // The page always opens dark (theme toggle is opt-in), so the browser chrome stays black.
  themeColor: "#000000",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the pre-paint script below may set data-theme="light"
    // before hydration, overwriting the server-rendered dark default (Next.js 16
    // preventing-flash guide pattern).
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${poetsenOne.variable} ${inter.variable}`}
    >
      <head>
        {/* Runs synchronously before first paint: applies the stored theme. */}
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static local constant from lib/theme (no user input); Next.js 16 flash-prevention guide pattern */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <ScrollToTopButton />
      </body>
    </html>
  );
}
