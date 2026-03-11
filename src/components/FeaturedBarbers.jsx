import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const barbers = [
  { id: 1, name: "Elite Cuts Lagos", location: "Ikeja, Lagos • 4.2km away", price: "₦4,500", rating: "4.9", image: "/images/barber-featured-1.jpg" },
  { id: 2, name: "The Classic Groom", location: "Lekki Phase 1, Lagos", price: "₦6,000", rating: "4.8", image: "/images/barber-featured-2.jpg" },
  { id: 3, name: "Sharp Edge Studio", location: "Wuse II, Abuja", price: "₦5,500", rating: "4.7", image: "/images/featured-barber-3.jpg" },
  { id: 4, name: "Legendary Fades", location: "Surulere, Lagos", price: "₦3,500", rating: "4.9", image: "/images/featured-barber-4.png" },
];

const FeaturedBarbers = () => {
  return (
    <section className="w-full py-24 bg-white border-y border-slate-100/50">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-center md:items-end justify-between mb-16 gap-6 text-center md:text-left"
        >
          <div>
            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Top Performers</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Featured Barbers</h2>
            <p className="text-slate-500 font-medium">Hand-picked premium shops for the ultimate grooming experience.</p>
          </div>
          <Link className="text-primary font-bold uppercase text-xs tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform mb-2" to="/explore">
            View all
            <span className="material-symbols-outlined">arrow_right_alt</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {barbers.map((barber, idx) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <Link className="group cursor-pointer block" to={`/barber/${barber.id}`}>
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-6 bg-slate-100 shadow-sm border border-slate-100">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover"
                    alt={barber.name}
                    src={barber.image}
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xl shadow-black/5 border border-white">
                    <span className="material-symbols-outlined text-yellow-500 text-sm fill-1" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                    <span className="text-xs font-bold text-slate-900">{barber.rating}</span>
                  </div>
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-2 group-hover:text-primary transition-colors tracking-tight">
                  {barber.name}
                </h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{barber.location}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    From <span className="text-lg text-slate-900 ml-1">{barber.price}</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary group-hover:underline">Book Now</span>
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
