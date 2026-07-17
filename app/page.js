import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import FeaturedCategories from "@/components/FeaturedCategories/FeaturedCategories";
import FeaturedProducts from "@/components/FeaturedProducts/FeaturedProducts";
import PromotionalBanner from "@/components/PromotionalBanner/PromotionalBanner";
import BestSellers from "@/components/BestSellers/BestSellers";
import Testimonials from "@/components/Testimonials/Testimonials";
import Newsletter from "@/components/Newsletter/Newsletter";
import Footer from "@/components/Footer/Footer";
export default function Home() {
  return (
    <>
      <Navbar />

<Hero />

<FeaturedCategories />

<PromotionalBanner />

<FeaturedProducts />

  <BestSellers />

  <Testimonials />

  <Newsletter />

<Footer/>



    </>
  );
}