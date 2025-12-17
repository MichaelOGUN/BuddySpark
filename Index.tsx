import Hero from "@/components/landing/Hero";
import Crisis from "@/components/landing/Crisis";
import Screenshots from "@/components/landing/Screenshots";
import HowItWorks from "@/components/landing/HowItWorks";
import Results from "@/components/landing/Results";
import Pricing from "@/components/landing/Pricing";
import PilotForm from "@/components/landing/PilotForm";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Hero />
      <Crisis />
      <Screenshots />
      <HowItWorks />
      <Results />
      <Pricing />
      <PilotForm />
      <Footer />
    </main>
  );
};

export default Index;
