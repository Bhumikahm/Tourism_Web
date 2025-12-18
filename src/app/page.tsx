import Header from '@/components/header';
import HeroSection from '@/app/hero-section';
import AttractionsSection from '@/app/attractions-section';
import FoodSection from '@/app/food-section';
import ChaatsSection from '@/app/chaats-section';
import ShoppingSection from '@/app/shopping-section';
import TechNightlifeSection from '@/app/tech-nightlife-section';
import CultureSection from '@/app/culture-section';
import HistorySection from './history-section';
import TravelGuideSection from '@/app/travel-guide-section';
import TripPlannerSection from '@/app/trip-planner-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AttractionsSection />
        <FoodSection />
        <ChaatsSection />
        <ShoppingSection />
        <CultureSection />
        <HistorySection />
        <TechNightlifeSection />
        <TravelGuideSection />
        <TripPlannerSection />
      </main>
      <Footer />
    </div>
  );
}
