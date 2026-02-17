
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Story', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 lg:px-20 py-4 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex flex-col items-start leading-tight">
          <span className={`font-serif text-2xl tracking-[0.15em] transition-colors duration-500 ${isScrolled ? 'text-stone-900' : 'text-stone-100'}`}>MERAKI</span>
          <span className={`text-[10px] uppercase tracking-[0.4em] transition-colors duration-500 ${isScrolled ? 'text-[#C8A27A]' : 'text-stone-300'}`}>Coffee Culture</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm uppercase tracking-[0.2em] hover:text-[#C8A27A] transition-colors duration-300 ${
                isScrolled ? 'text-stone-600' : 'text-stone-200'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className={`px-6 py-2 text-xs uppercase tracking-widest border transition-all duration-300 ${
              isScrolled 
                ? 'border-[#C8A27A] text-[#C8A27A] hover:bg-[#C8A27A] hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-stone-900'
            }`}
          >
            Visit Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-stone-100"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? 'text-stone-900' : 'text-stone-100'} />
          ) : (
            <Menu className={isScrolled ? 'text-stone-900' : 'text-stone-100'} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#F8F6F2] z-[60] flex flex-col items-center justify-center space-y-8 transition-transform duration-700 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button 
          className="absolute top-6 right-6 p-4 text-[#C8A27A]"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-serif text-stone-800 tracking-widest hover:text-[#C8A27A] transition-colors"
          >
            {link.name}
          </a>
        ))}
        <a 
          href="#contact"
          onClick={() => setMobileMenuOpen(false)}
          className="mt-8 px-10 py-3 bg-[#C8A27A] text-white text-sm uppercase tracking-widest rounded-sm shadow-lg active:scale-95 transition-transform"
        >
          Visit Us
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
