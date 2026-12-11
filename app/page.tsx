import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import CTABanner from "@/components/sections/CTABanner";
import AboutSnippet from "@/components/sections/AboutSnippet";
import StatsBar from "@/components/sections/StatsBar";
import Testimonials from "@/components/sections/Testimonials";
import WhyChooseALFA from "@/components/sections/WhyChooseALFA";
import HowItWorks from "@/components/sections/HowItWorks";
import PricingBlock from "@/components/sections/PricingBlock";
import FAQSection from "@/components/sections/FAQSection";
import LocationCard from "@/components/sections/LocationCard";
import InstagramFeed from "@/components/sections/InstagramFeed";
import NumerologyCalculator from "@/components/sections/NumerologyCalculator";
import DailyHoroscope from "@/components/sections/DailyHoroscope";
import LiveTransits from "@/components/sections/LiveTransits";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <HowItWorks />
      <CTABanner />
      <StatsBar />
      <AboutSnippet />
      <Testimonials />
      <PricingBlock />
      <WhyChooseALFA />
      <FAQSection />
      <LocationCard />
      {/* Secondary widgets sit below the conversion content */}
      <NumerologyCalculator />
      <DailyHoroscope />
      <LiveTransits />
      <InstagramFeed />
    </>
  );
}
