import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative px-6 py-12 lg:pt-12 lg:pb-24 overflow-hidden bg-[#fafbff]">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[140px]"
        ></motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
          className="absolute top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-200/40 rounded-full blur-[120px]"
        ></motion.div>
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10"
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-primary/10 text-primary rounded-full"
            >
              #1 Barber Marketplace in Nigeria
            </motion.span>
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-800 leading-[1.1] tracking-[-0.04em] mb-8">
              Find the Best <span className="text-primary">Barbers</span> Near You
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-xl">
              Discover top-rated barbershops across Lagos, Abuja, and Port Harcourt. Book your next fresh fade in seconds.
            </p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col md:flex-row gap-3 p-2 bg-white shadow-2xl shadow-slate-200 rounded-2xl border border-slate-100"
            >
              <div className="flex-1 flex items-center gap-3 px-4 py-3">
                <span className="material-symbols-outlined text-primary">content_cut</span>
                <input
                  className="w-full border-none focus:ring-0 text-slate-900 bg-transparent outline-none"
                  placeholder="Service (e.g. Skin Fade)"
                  type="text"
                />
              </div>
              <div className="hidden md:block w-px h-10 bg-slate-200 self-center"></div>
              <div className="flex-1 flex items-center gap-3 px-4 py-3">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <input
                  className="w-full border-none focus:ring-0 text-slate-900 bg-transparent outline-none"
                  placeholder="Location (e.g. Lekki)"
                  type="text"
                />
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-5 md:p-5 rounded-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-primary/30 active:scale-95 flex items-center justify-center gap-2"
              >
                <span className="md:hidden font-bold text-sm uppercase tracking-widest">Search</span>
                <span className="material-symbols-outlined font-bold">search</span>
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[3/2.3] rounded-3xl overflow-hidden shadow-2xl bg-slate-100 border-8 border-white">
              <img
                className="w-full h-full object-cover"
                alt="Modern barbershop interior"
                src="/images/barber-black-1.png"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-100"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Verified Shops</span>
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="size-10 rounded-full border-4 border-white overflow-hidden bg-slate-100 shadow-sm">
                    <img src={`/images/avatar-black-${i}.png`} alt="user" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-900 leading-none">2,000+ Customers</span>
                <div className="flex items-center text-yellow-500 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[10px] fill-1" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
