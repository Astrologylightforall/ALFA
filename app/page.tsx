import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import ServicesGrid from "@/components/sections/ServicesGrid";
import HowItWorks from "@/components/sections/HowItWorks";
import CTABanner from "@/components/sections/CTABanner";
import AboutSnippet from "@/components/sections/AboutSnippet";
import Testimonials from "@/components/sections/Testimonials";
import WhyChooseALFA from "@/components/sections/WhyChooseALFA";
import PricingBlock from "@/components/sections/PricingBlock";
import FAQSection from "@/components/sections/FAQSection";
import LocationCard from "@/components/sections/LocationCard";
import Topics from "@/components/sections/Topics";
import Rashis from "@/components/sections/Rashis";
import Navagraha from "@/components/sections/Navagraha";
import PhotoStrip from "@/components/sections/PhotoStrip";
import InstagramFeed from "@/components/sections/InstagramFeed";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <Topics />
      <HowItWorks />
      <CTABanner />
      <AboutSnippet />
      <PhotoStrip />
      <Rashis />
      <Navagraha />
      <Testimonials />
      <WhyChooseALFA />
      <PricingBlock />
      <FAQSection />
      <LocationCard />
      <InstagramFeed />
    </>
  );
}
