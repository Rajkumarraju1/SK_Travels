import React from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import StickyBar from './components/StickyBar';
import FloatingCTA from './components/FloatingCTA';
import Footer from './components/Footer';

// Sections
import Hero from './sections/Hero';
import Calculator from './sections/Calculator';
import Packages from './sections/Packages';
import Services from './sections/Services';
import Fleet from './sections/Fleet';
import WhyChooseUs from './sections/WhyChooseUs';
import ServiceAreas from './sections/ServiceAreas';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import About from './sections/About';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-[#0D0D0D] overflow-x-hidden text-white">
      {/* Premium initial load overlay */}
      <Loader />

      {/* Navigation Headers */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main>
        <Hero />
        <Calculator />
        <Services />
        <Fleet />
        <Packages />
        <WhyChooseUs />
        <ServiceAreas />
        <Testimonials />
        <FAQ />
        <About />
        <Contact />
      </main>

      {/* Page Footer */}
      <Footer />

      {/* Floating pulsing call widgets */}
      <FloatingCTA />

      {/* Mobile only sticky footer anchors */}
      <StickyBar />
    </div>
  );
}

export default App;
