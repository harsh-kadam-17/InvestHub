
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PerformanceSection } from './components/PerformanceSection';
import { AdvisorMarketplace } from './components/AdvisorMarketplace';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0F172A]">
      <Header />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <PerformanceSection />
      <AdvisorMarketplace />
      <FinalCTA />
      <Footer />
    </div>
  );
}