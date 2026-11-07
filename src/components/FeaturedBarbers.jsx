import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const barbers = [
  {
    id: 1,
    name: "Elite Cuts Lagos",
    location: "Ikeja, Lagos",
    distance: "1.2 km away",
    price: "₦4,500",
    rating: "4.9",
    reviewsCount: 148,
    image: "/images/barber-featured-1.jpg"
  },
  {
    id: 2,
    name: "The Classic Groom",
    location: "Lekki Phase 1, Lagos",
    distance: "3.5 km away",
    price: "₦6,000",
    rating: "4.8",
    reviewsCount: 96,
    image: "/images/barber-featured-2.jpg"
  },
  {
    id: 3,
    name: "Sharp Edge Studio",
    location: "Wuse II, Abuja",
    distance: "0.8 km away",
    price: "₦5,500",
    rating: "4.7",
    reviewsCount: 112,
    image: "/images/featured-barber-3.jpg"
  },
  {
    id: 4,
    name: "Legendary Fades",
    location: "Surulere, Lagos",
    distance: "2.1 km away",
    price: "₦3,500",
    rating: "4.9",
    reviewsCount: 204,
    image: "/images/featured-barber-4.png"
  },
];

const FeaturedBarbers = () => {
  return (
    <section className="w-full py-16 sm:py-20 bg-white border-b border-[#E5EAF2]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-2 block">
              Top Rated
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight font-heading">
              Featured barbershops
            </h2>
            <p className="text-slate-600 mt-2 text-base">
              Verified grooming professionals known for consistency, hygiene, and craft.
            </p>
          </div>
          <Link
            className="text-primary font-semibold text-sm flex items-center gap-1.5 hover:text-[#1048bc] transition-colors"
            to="/explore"
          >
            <span>View all shops</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {barbers.map((barber, idx) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
            >
              <Link
                className="group flex flex-col h-full bg-white rounded-2xl border border-[#E5EAF2] hover:border-primary/40 hover:shadow-card transition-all duration-300 overflow-hidden"
                to={`/barber/${barber.id}`}
              >
                {/* Shop Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={barber.name}
                    src={barber.image}
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm border border-white">
                    <span
                      className="material-symbols-outlined text-amber-500 text-sm"
                      style={{ fontVariationSettings: '"FILL" 1' }}
                    >
                      star
                    </span>
                    <span className="text-xs font-bold text-navy">{barber.rating}</span>
                    <span className="text-[11px] text-slate-400">({barber.reviewsCount})</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-lg text-navy mb-1 group-hover:text-primary transition-colors font-heading">
                    {barber.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-slate-500 mb-4">
                    <span className="material-symbols-outlined text-sm text-slate-400">location_on</span>
                    <span className="truncate">{barber.location}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-400 whitespace-nowrap">{barber.distance}</span>
                  </div>

                  <div className="mt-auto pt-3 border-t border-[#E5EAF2] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-medium text-slate-400 block">Starting from</span>
                      <span className="text-base font-bold text-navy tracking-tight">{barber.price}</span>
                    </div>
                    <span className="text-xs font-semibold text-primary group-hover:underline flex items-center gap-0.5">
                      View shop
                      <span className="material-symbols-outlined text-sm">chevron_right</span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBarbers;