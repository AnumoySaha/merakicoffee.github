
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuCategory } from '../types';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(MenuCategory.SIGNATURE);

  const categories = Object.values(MenuCategory);

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 px-6 md:px-12 lg:px-20 bg-white">
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h2 className="text-[#C8A27A] text-sm uppercase tracking-[0.4em] mb-4">Our Offering</h2>
        <h3 className="font-serif text-4xl md:text-5xl text-stone-800 mb-12">The Signature Collection</h3>
        
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-12 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] md:text-xs uppercase tracking-[0.3em] transition-all duration-300 pb-2 relative ${
                activeCategory === cat 
                  ? 'text-[#C8A27A]' 
                  : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C8A27A] animate-scale-x" />
              )}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12 text-left">
          {filteredItems.map((item) => (
            <div key={item.id} className="group cursor-default">
              <div className="flex justify-between items-baseline mb-2">
                <h4 className="font-serif text-xl text-stone-800 group-hover:text-[#C8A27A] transition-colors duration-300">
                  {item.name}
                </h4>
                <div className="flex-grow mx-4 border-b border-stone-100 group-hover:border-[#C8A27A]/30 transition-colors"></div>
                <span className="font-serif text-stone-600">{item.price}</span>
              </div>
              <p className="text-sm text-stone-400 font-light leading-relaxed italic">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scale-x {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .animate-scale-x {
          animation: scale-x 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Menu;
