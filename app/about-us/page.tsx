import HeroSection from "./components/HeroSection";
import WhoWeAreSection from "./components/WhoWeAreSection";
import StatementSection from "./components/StatementSection";
import FourLayersSection from "./components/FourLayersSection";
import CompetitivePositionSection from "./components/CompetitivePositionSection";
import ProblemSection from "./components/ProblemSection";
import MetricsSection from "./components/MetricsSection";
import CtaSection from "./components/CtaSection";
export const metadata = {
  title: "About Us | AquaNoxx",
  description:
    "Learn about AquaNoxx's AI-orchestrated global hydration infrastructure platform.",
};

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800 antialiased overflow-x-hidden">
      <HeroSection />
      <WhoWeAreSection />
      <StatementSection />
      <ProblemSection />
      <FourLayersSection />
      <CompetitivePositionSection />
      <MetricsSection />
      <CtaSection />
    </main>
  );
}
