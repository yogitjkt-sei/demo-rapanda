import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import MenuSection from "./components/MenuSection";
import FishPicker from "./components/FishPicker";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Reservation from "./components/Reservation";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <MenuSection />
        <FishPicker />
        <Gallery />
        <Testimonials />
        <Reservation />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
