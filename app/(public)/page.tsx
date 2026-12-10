import type { Metadata } from "next";
import { AdvantagesGrid } from "./_components/AdvantagesGrid";
import { AffiliatePanel } from "./_components/AffiliatePanel";
import { BlogCards } from "./_components/BlogCards";
import { CountriesTimeline } from "./_components/CountriesTimeline";
import { Faq } from "./_components/Faq";
import { Hero } from "./_components/Hero";
import { HowItWorks } from "./_components/HowItWorks";
import { IntroPlatform } from "./_components/IntroPlatform";
import { KeyFeatures } from "./_components/KeyFeatures";
import { PaymentLogos } from "./_components/PaymentLogos";
import { PaymentMethods } from "./_components/PaymentMethods";
import { ServicesTabs } from "./_components/ServicesTabs";
import { StatsCounter } from "./_components/StatsCounter";
import { StoryBehind } from "./_components/StoryBehind";
import { Testimonials } from "./_components/Testimonials";
import { WhoCanBenefit } from "./_components/WhoCanBenefit";
import { WhyChooseUs } from "./_components/WhyChooseUs";

export const metadata: Metadata = {
  title: "Inforisen — World's Best and Cheapest SMM Panel Services Provider",
};

/**
 * Landing page assembly (pages only assemble, per /next-structure), in Figma
 * Home order: Hero · Intro · Stats · Services · How It Works · Payment Methods ·
 * Key Features · Story · Advantages · Who Can Benefit · Affiliate · Why Choose Us ·
 * Testimonials · Countries · FAQ · Blogs · Payment Logos.
 * (Figma's duplicate Key Features block is built once — D1.)
 */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <IntroPlatform />
      <StatsCounter />
      <ServicesTabs />
      <HowItWorks />
      <PaymentMethods />
      <KeyFeatures />
      <StoryBehind />
      <AdvantagesGrid />
      <WhoCanBenefit />
      <AffiliatePanel />
      <WhyChooseUs />
      <Testimonials />
      <CountriesTimeline />
      <Faq />
      <BlogCards />
      <PaymentLogos />
    </main>
  );
}
