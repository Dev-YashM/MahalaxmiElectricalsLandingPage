import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/layout/WhatsAppButton';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import CoolerRentals from './components/sections/CoolerRentals';
import CoolerSales from './components/sections/CoolerSales';
import WhyChooseUs from './components/sections/WhyChooseUs';
import AppPromotion from './components/sections/AppPromotion';
import ElectricalServices from './components/sections/ElectricalServices';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <CoolerRentals />
        <CoolerSales />
        <WhyChooseUs />
        <AppPromotion />
        <ElectricalServices />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
