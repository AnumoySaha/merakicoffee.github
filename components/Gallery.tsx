
import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 px-6 md:px-12 lg:px-20 bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#C8A27A] text-sm uppercase tracking-[0.4em] mb-4">Gallery</h2>
          <h3 className="font-serif text-4xl md:text-5xl text-stone-800">Moments Captured</h3>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <div 
              key={idx} 
              className="relative overflow-hidden group rounded-lg shadow-sm"
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/40 transition-colors duration-500 flex items-center justify-center">
                <p className="text-white font-serif italic text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                  {img.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
