import HeroSection from '../../components/sections/HeroSection/HeroSection';
import PromoCards from '../../components/sections/PromoCards/PromoCards';
import FarmersSection from '../../components/sections/FarmersSection/FarmersSection';
import ProductsGrid from '../../components/sections/ProductsGrid/ProductsGrid';
import Testimonials from '../../components/sections/Testimonials/Testimonials';
import BestOffers from '../../components/sections/BestOffers/BestOffers';
import HealthyFuture from '../../components/sections/HealthyFuture/HealthyFuture';
import CategoriesSection from '../../components/sections/CategoriesSection/CategoriesSection';
import NewsSection from '../../components/sections/NewsSection/NewsSection';
import NewsletterBanner from '../../components/sections/NewsletterBanner/NewsletterBanner';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <PromoCards />
      <FarmersSection />
      <ProductsGrid />
      <Testimonials />
      <BestOffers />
      <HealthyFuture />
      <CategoriesSection />
      <NewsSection />
      <NewsletterBanner />
    </main>
  );
}
