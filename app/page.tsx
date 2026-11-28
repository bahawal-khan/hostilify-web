import { Benefits, CitiesSection, DiscountCalculator, FAQ, FeaturedHostels, FinalCTA, Hero, HowItWorks, ProblemSolution, StatsBand, Testimonials, UniMarquee, VerificationSection } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBand />
      <UniMarquee />
      <ProblemSolution />
      <HowItWorks />
      <DiscountCalculator />
      <VerificationSection />
      <FeaturedHostels />
      <CitiesSection />
      <Benefits />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
