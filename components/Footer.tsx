
import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F8F6F2] border-t border-stone-200/50 py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2 space-y-6">
            <div className="flex flex-col items-start leading-tight">
              <span className="font-serif text-3xl tracking-[0.15em] text-stone-800">MERAKI</span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#C8A27A]">Coffee Culture</span>
            </div>
            <p className="text-stone-500 font-light leading-relaxed max-w-sm">
              Artfully roasting beans and crafting experiences in the heart of Salt Lake, Kolkata. Join us for a cup of mindfulness.
            </p>
            <div className="flex items-center space-x-6">
              {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
                <a key={i} href="#" className="text-stone-400 hover:text-[#C8A27A] transition-colors duration-300 transform hover:scale-110">
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-stone-800 font-semibold">Explore</h4>
            <ul className="text-sm text-stone-500 space-y-4 font-light">
              <li><a href="#about" className="hover:text-[#C8A27A] transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-[#C8A27A] transition-colors">Brewing Menu</a></li>
              <li><a href="#gallery" className="hover:text-[#C8A27A] transition-colors">The Space</a></li>
              <li><a href="#" className="hover:text-[#C8A27A] transition-colors">Careers</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-stone-800 font-semibold">Legal</h4>
            <ul className="text-sm text-stone-500 space-y-4 font-light">
              <li><a href="#" className="hover:text-[#C8A27A] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#C8A27A] transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-[#C8A27A] transition-colors">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-200/50 flex flex-col md:flex-row justify-between items-center text-[10px] text-stone-400 uppercase tracking-widest gap-4">
          <p>© 2026 Meraki Coffee. All rights reserved.</p>
          <div className="flex items-center space-x-2">
            <span>Made with soul in Kolkata</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
