import HeroBanner from "./components/HeroBanner";
import HydrationPortfolio from "./components/HydrationPortfolio";
import TrustStrip from "./components/TrustStrip";
import BentoGridSection from "./components/BentoGridSection";
import SignalToDeliverySection from "./components/SignalToDeliverySection";
import WhyAquaNoxxSection from "./components/WhyAquaNoxxSection";
import HAASSection from "./components/HAASSection";
import GlobalNetworkSection from "./components/GlobalNetworkSection";
import ForBusinessSection from "./components/ForBusinessSection";
import CustomerStories from "./components/CustomerStories";
import Hydrated from "./components/Hydrated";
export default function HomePage() {
  return (
    <main className="flex-1 bg-stone-50 font-manrope text-slate-700">
      <HeroBanner />
      <TrustStrip />
      <HydrationPortfolio />
      <BentoGridSection />
      <SignalToDeliverySection />
      <WhyAquaNoxxSection />
      <HAASSection />
      <GlobalNetworkSection />
      <ForBusinessSection />
      <Hydrated />
      <CustomerStories />
    </main>
  );
}
