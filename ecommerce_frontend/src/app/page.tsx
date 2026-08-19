import CategorySection from "../components/home/CategorySection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import Hero from "../components/home/Hero";
import WhyChooseUs from "../components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero/>
      <CategorySection/>
      <FeaturedProducts/>
      <WhyChooseUs/>
    </>
  );
}
