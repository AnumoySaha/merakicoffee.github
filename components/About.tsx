
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <div className="relative group">
          <div className="absolute -inset-4 border border-[#C8A27A]/20 transition-all duration-700 group-hover:inset-0"></div>
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
            alt="Interior" 
            className="w-full h-[500px] object-cover rounded-sm shadow-2xl transition-transform duration-1000 group-hover:scale-[1.02]"
          />
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-[#C8A27A]/5 rounded-full blur-3xl -z-10"></div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-[#C8A27A] text-sm uppercase tracking-[0.4em]">Our Story</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-stone-800 leading-[1.2]">
              The Heart of Every <span className="italic">Cup</span>
            </h3>
          </div>
          
          <div className="space-y-6 text-stone-600 font-light leading-relaxed max-w-xl">
            <p>
              Meraki signifies doing something with soul, creativity, or love — when you leave 
              "a piece of yourself" in your work. At our Salt Lake sanctuary, this isn't just a 
              philosophy; it's our daily ritual.
            </p>
            <p>
              Born from a passion for refined aesthetics and artisanal coffee culture, Meraki Coffee 
              brings the sophisticated soul of European boutiques to the vibrant lanes of Kolkata. 
              We believe coffee is a sensory dialogue, a moment of pause in a restless world.
            </p>
          </div>

          <div className="pt-8 flex flex-col items-start space-y-4">
            <p className="font-signature text-4xl text-[#C8A27A]">Meraki Team</p>
            <div className="w-12 h-[1px] bg-[#C8A27A]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
