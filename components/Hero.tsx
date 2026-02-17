
import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.scrollY);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-100 ease-out"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")',
          transform: `translateY(${offsetY * 0.4}px) scale(1.1)` 
        }}
      >
        {/* Soft Coffee Overlay */}
        <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-transparent to-[#F8F6F2]"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <p className="text-[#C8A27A] uppercase tracking-[0.5em] text-xs md:text-sm mb-6 animate-fade-in-up">
          Salt Lake, Kolkata
        </p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-8xl text-stone-100 leading-tight mb-8 drop-shadow-lg tracking-tight">
          Crafted with <span className="italic">Passion.</span><br />
          Served with <span className="italic">Soul.</span>
        </h1>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
          <a 
            href="#menu" 
            className="w-full sm:w-auto px-10 py-4 bg-[#C8A27A] text-white text-xs uppercase tracking-[0.3em] hover:bg-[#A88B6A] transition-all duration-500 transform hover:scale-[1.03] shadow-xl"
          >
            View Menu
          </a>
          <a 
            href="#contact" 
            className="w-full sm:w-auto px-10 py-4 border border-white/50 backdrop-blur-sm text-white text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-stone-900 transition-all duration-500 transform hover:scale-[1.03]"
          >
            Visit Us
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-stone-400">
        <p className="text-[10px] uppercase tracking-widest mb-2 opacity-60">Discover</p>
        <ChevronDown size={20} strokeWidth={1} />
      </div>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default Hero;
