
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Watermark: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none select-none overflow-hidden opacity-[0.03]">
      <div 
        className="absolute inset-0 flex flex-wrap gap-x-24 gap-y-32 justify-center items-center rotate-[-25deg] scale-125"
      >
        {Array.from({ length: 150 }).map((_, i) => (
          <span 
            key={i} 
            className="text-stone-900 font-serif tracking-[0.4em] text-xs uppercase whitespace-nowrap"
          >
            FUSED PIXELS
          </span>
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading for premium feel
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#F8F6F2] flex items-center justify-center z-[100]">
        <div className="flex flex-col items-center">
          <div className="w-16 h-[2px] bg-[#C8A27A] animate-pulse mb-4"></div>
          <p className="font-serif italic tracking-[0.2em] text-[#C8A27A] animate-pulse">MERAKI</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-x-hidden selection:bg-[#C8A27A]/20">
      <Watermark />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
