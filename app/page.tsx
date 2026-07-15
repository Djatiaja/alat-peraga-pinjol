import Hero from "./components/Hero";
import InterestTrick from "./components/InterestTrick";
import DebtSpiral from "./components/DebtSpiral";
import FeeBreakdown from "./components/FeeBreakdown";
import ComparisonChart from "./components/ComparisonChart";
import DebtCalculator from "./components/DebtCalculator";
import ImpactInfographic from "./components/ImpactInfographic";
import RegulationInfo from "./components/RegulationInfo";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="bg-[#0F172A] font-sans">
      <Hero />
      <InterestTrick />
      <DebtSpiral />
      <FeeBreakdown />
      <ComparisonChart />
      <DebtCalculator />
      <ImpactInfographic />
      <RegulationInfo />
      <Footer />
    </div>
  );
}
