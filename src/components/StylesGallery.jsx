import React from 'react';
import { motion } from 'framer-motion';

const styles = [
  { id: 1, title: "Low Taper Fade", shop: "TopG Barbers", image: "/images/style-1.png" },
  { id: 2, title: "Sculpted Beard", shop: "Lush Locs", image: "/images/style-2.png" },
  { id: 3, title: "Waves & Fade", shop: "Sharp Edge Studios", image: "/images/style-3.png" },
  { id: 4, title: "Dreadlocks & Twists", shop: "Ikeja Elite Cuts", image: "/images/style-4.png" },
  { id: 5, title: "Precision Lineup", shop: "The Fade Room", image: "/images/style-5.jpg" },
  { id: 6, title: "Textured Burst Fade", shop: "Classic Groom", image: "/images/style-6.jpg" },
];

const StylesGallery = () => {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-slate-900">
            Haircut Styles Gallery
          </h2>
          <p className="text-slate-500 font-medium text-lg max-w-2xl mb-12">
            Discover Nigeria's trendiest fades, dreadlocks, and sculpted beard styles. Find your next look and the barber who can make it happen.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex overflow-x-auto justify-center gap-8 border-b border-slate-100 w-full mb-12 scrollbar-hide no-scrollbar"
        >
          {["All Styles", "Fades & Tapers", "Dreadlocks & Braids", "Beard Grooming", "Buzz Cuts"].map((tab, i) => (
            <button
              key={i}
              className={`pb-3 font-bold text-sm whitespace-nowrap transition-all ${i === 0 ? 'border-b-2 border-primary text-primary' : 'border-b-2 border-transparent text-slate-400 hover:text-slate-900'}`}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-20 w-full">
          {styles.map((style, idx) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-3xl aspect-[3/4] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.7 }}
                src={style.image} 
                className="absolute inset-0 w-full h-full object-cover" 
                alt={style.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full text-left translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-white text-xl font-bold mb-1 tracking-tight">{style.title}</p>
                <p className="text-white/70 text-sm font-medium">Featured by {style.shop}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StylesGallery;
