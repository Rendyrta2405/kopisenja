import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import MenuSection from "@/components/menu-section";
import AboutSection from "@/components/about-section";
import TestimonialSlider from "@/components/testimonial-slider";
import InstagramFeed from "@/components/instagram-feed";
import BookingSection from "@/components/booking-section";
import Footer from "@/components/footer";
import CustomCursor from "@/components/custom-cursor";
import StructuredData from "@/components/structured-data";

export default function Home() {
  return (
    <>
      <StructuredData />
      <CustomCursor />
      <div className="grain-overlay" />

      <main>
        <Navbar />
        <Hero />
        <MenuSection />
        <AboutSection />
        <TestimonialSlider />
        <InstagramFeed />
        <BookingSection />
        <Footer />
      </main>
    </>
  );
}