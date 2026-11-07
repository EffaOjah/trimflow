import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const allStyles = [
  { id: 1, title: "Low Taper Fade", shop: "TopG Barbers", category: "Fades & Tapers", image: "/images/style-1.png", barberId: 1 },
  { id: 2, title: "Sculpted Beard", shop: "Lush Locs", category: "Beard Grooming", image: "/images/style-2.png", barberId: 2 },
  { id: 3, title: "Waves & Crisp Lineup", shop: "Sharp Edge Studios", category: "Fades & Tapers", image: "/images/style-3.png", barberId: 3 },
  { id: 4, title: "Dreadlocks & Twists", shop: "Ikeja Elite Cuts", category: "Dreadlocks & Braids", image: "/images/style-4.png", barberId: 4 },
  { id: 5, title: "Precision Lineup", shop: "The Fade Room", category: "Buzz Cuts", image: "/images/style-5.jpg", barberId: 1 },
  { id: 6, title: "Textured Burst Fade", shop: "The Classic Groom", category: "Fades & Tapers", image: "/images/style-6.jpg", barberId: 2 },
];

const categories = [
  "All styles",
  "Fades & Tapers",
  "Dreadlocks & Braids",
  "Beard Grooming",
  "Buzz Cuts"
];

const StylesGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All styles");

  const displayedStyles = selectedCategory === "All styles"
    ? allStyles
    : allStyles.filter(style => style.category === selectedCategory);

  return (
    <section className="w-full py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-2 block">
            Haircut Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy font-heading">
            Find your next look
          </h2>
          <p className="text-slate-600 mt-2 text-base">
            Browse real haircuts created by barbers on Kuttly. Click any style to view the shop that created it.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex overflow-x-auto justify-start sm:justify-center gap-2 pb-3 mb-10 no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-primary text-white shadow-sm font-semibold'
                    : 'bg-[#F7F9FC] text-slate-600 hover:text-navy hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Style Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {displayedStyles.map((style, idx) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
            >
              <Link
                to={`/barber/${style.barberId}`}
                className="group relative block overflow-hidden rounded-2xl aspect-[4/5] bg-slate-100 shadow-sm hover:shadow-card transition-all duration-300"
              >
                <img
                  src={style.image}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  alt={style.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-5 w-full text-left">
                  <span className="inline-block text-[11px] font-semibold text-[#EFF5FF] bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-md mb-2">
                    {style.category}
                  </span>
                  <p className="text-white text-lg font-bold tracking-tight font-heading">
                    {style.title}
                  </p>
                  <p className="text-slate-300 text-xs font-medium mt-1 flex items-center justify-between">
                    <span>By {style.shop}</span>
                    <span className="text-white text-xs font-semibold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                      View shop
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </span>
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StylesGallery;