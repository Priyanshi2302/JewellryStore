import { BrandStory } from "../components/BrandStory";
import { Collections } from "../components/Collections";
import { Editorial } from "../components/Editorial";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { Navbar } from "../components/Navbar";
import { Newsletter } from "../components/Newsletter";
import { Products } from "../components/Products";
import { Testimonials } from "../components/Testimonials";

export function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <Products />
        <BrandStory />
        <Editorial />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
