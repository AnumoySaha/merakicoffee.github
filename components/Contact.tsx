
import React from 'react';
import { MapPin, Phone, Mail, Coffee } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-[#C8A27A] text-sm uppercase tracking-[0.4em]">Visit Us</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-stone-800">We're in the Neighborhood</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 p-8 bg-[#F8F6F2] rounded-sm transition-transform hover:-translate-y-1 duration-300">
              <h4 className="font-serif text-xl text-stone-800 border-b border-[#C8A27A]/20 pb-2">Opening Hours</h4>
              <ul className="text-sm text-stone-600 space-y-2 font-light">
                <li className="flex justify-between"><span>Mon - Fri</span> <span>08:00 - 22:00</span></li>
                <li className="flex justify-between"><span>Sat - Sun</span> <span>09:00 - 23:00</span></li>
              </ul>
            </div>
            <div className="space-y-4 p-8 border border-[#F8F6F2] rounded-sm">
              <h4 className="font-serif text-xl text-stone-800 border-b border-[#C8A27A]/20 pb-2">Contact Info</h4>
              <ul className="text-sm text-stone-600 space-y-4 font-light">
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#C8A27A] mt-1 shrink-0" />
                  <span>AJ Block, Sector II, Salt Lake City, Kolkata - 700091</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-[#C8A27A] shrink-0" />
                  <span>+91 98300 00000</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} className="text-[#C8A27A] shrink-0" />
                  <span>hello@merakicoffee.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Placeholder for Map */}
          <div className="w-full h-64 bg-stone-100 rounded-lg overflow-hidden relative group">
             <div className="absolute inset-0 bg-cover bg-center grayscale opacity-60 group-hover:grayscale-0 transition-all duration-1000" style={{ backgroundImage: 'url("https://picsum.photos/id/237/800/400")'}}></div>
             <div className="absolute inset-0 flex items-center justify-center bg-stone-900/10 group-hover:bg-transparent transition-colors">
                <a href="#" className="bg-white px-6 py-2 rounded-full text-xs uppercase tracking-widest shadow-xl text-stone-800 hover:bg-[#C8A27A] hover:text-white transition-colors duration-300">Open Maps</a>
             </div>
          </div>
        </div>

        <div className="bg-[#F8F6F2]/50 p-8 md:p-12 rounded-sm border border-[#C8A27A]/10">
          <div className="flex justify-center mb-8">
            <Coffee className="text-[#C8A27A] opacity-30" size={32} />
          </div>
          <h4 className="font-serif text-3xl text-stone-800 text-center mb-8">Reservations & Queries</h4>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white border-none rounded-sm px-4 py-3 text-sm focus:ring-1 focus:ring-[#C8A27A] transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-white border-none rounded-sm px-4 py-3 text-sm focus:ring-1 focus:ring-[#C8A27A] transition-all outline-none"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-400">Subject</label>
              <select className="w-full bg-white border-none rounded-sm px-4 py-3 text-sm focus:ring-1 focus:ring-[#C8A27A] transition-all outline-none appearance-none cursor-pointer">
                <option>Table Reservation</option>
                <option>Event Inquiry</option>
                <option>General Feedback</option>
                <option>Artisan Partnerships</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-400">Your Message</label>
              <textarea 
                rows={4}
                className="w-full bg-white border-none rounded-sm px-4 py-3 text-sm focus:ring-1 focus:ring-[#C8A27A] transition-all outline-none resize-none"
                placeholder="Tell us something..."
              />
            </div>
            <button className="w-full py-4 bg-[#C8A27A] text-white text-xs uppercase tracking-[0.3em] hover:bg-[#A88B6A] transition-all duration-500 shadow-md">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
