import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Process from './components/Process';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsApp from './components/WhatsApp';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Process />
      <Services />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
      <WhatsApp />
    </div>
  );
}

export default App;
