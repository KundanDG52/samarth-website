import SmoothScroll    from "@/components/SmoothScroll";
import Navbar          from "@/components/Navbar";
import HeroSection     from "@/components/HeroSection";
import HeritageStrip   from "@/components/HeritageStrip";
import AboutSection    from "@/components/AboutSection";
import ContactSection  from "@/components/ContactSection";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <HeroSection />
        <HeritageStrip />
        <AboutSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}
