import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import PopularCities from "@/components/home/PopularCities";
import CategoryRecommendations from "@/components/home/CategoryRecommendations";
import LatestActivities from "@/components/home/LatestActivities";
import { HomePageJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HomePageJsonLd />
      <FaqJsonLd />
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <PopularCities />
        <CategoryRecommendations />
        <LatestActivities />
      </main>
      <Footer />
    </div>
  );
}
