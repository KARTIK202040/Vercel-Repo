
import AboutHero from './AboutHero';
import ShopStory from './ShopStory';
import ShopInfo from './ShopInfo';
import ProductShowcase from './ProductShowcase';
import VisitUs from './VisitUs';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50/30 to-orange-50/20">
      <AboutHero />
      <ShopStory />
      <ShopInfo />
      <ProductShowcase />
      <VisitUs />
    </div>
  );
}