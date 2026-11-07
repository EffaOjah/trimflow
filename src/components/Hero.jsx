import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  const navigate = useNavigate();
  const [service, setService] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (service.trim()) params.append('service', service.trim());
    if (location.trim()) params.append('location', location.trim());
    navigate(`/explore${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <section className="relative px-6 py-12 lg:py-20 overflow-hidden bg-[#F7F9FC]">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-[#EFF5FF] rounded-full blur-[120px]"></div>
        <div className="absolute top-[10%] -left-[10%] w-[45%] h-[45%] bg-[#EFF5FF] rounded-full blur-[100px]"></div>
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-[1.12] tracking-tight mb-6 font-heading">
              Find the best <span className="text-primary">barbers</span> near you
            </h1>

            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Discover trusted grooming professionals across Lagos, Abuja, and Port Harcourt. Explore authentic haircut portfolios, transparent prices, and book in seconds.
            </p>

            {/* Search Box */}
            <form
              onSubmit={handleSearch}
              className="p-2 sm:p-2.5 bg-white shadow-card rounded-2xl border border-[#E5EAF2] flex flex-col sm:flex-row gap-2"
            >
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-[#F7F9FC] rounded-xl border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all">
                <span className="material-symbols-outlined text-primary text-xl">content_cut</span>
                <input
                  className="w-full border-none focus:ring-0 text-[#17213B] placeholder-slate-400 bg-transparent outline-none text-sm font-medium"
                  placeholder="Service (e.g. Skin Fade, Beard)"
                  type="text"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                />
              </div>

              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-[#F7F9FC] rounded-xl border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all">
                <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                <input
                  className="w-full border-none focus:ring-0 text-[#17213B] placeholder-slate-400 bg-transparent outline-none text-sm font-medium"
                  placeholder="Location (e.g. Lekki, Ikeja)"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="bg-primary hover:bg-[#1048bc] text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <span className="text-sm">Find barbers</span>
                <span className="material-symbols-outlined text-lg">search</span>
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium">
              <span className="text-slate-400">Popular:</span>
              <button
                type="button"
                onClick={() => { setService('Skin Fade'); }}
                className="hover:text-primary transition-colors bg-white px-3 py-1 rounded-full border border-[#E5EAF2]"
              >
                Skin Fade
              </button>
              <button
                type="button"
                onClick={() => { setService('Beard Grooming'); }}
                className="hover:text-primary transition-colors bg-white px-3 py-1 rounded-full border border-[#E5EAF2]"
              >
                Beard Grooming
              </button>
              <button
                type="button"
                onClick={() => { setService('Dreadlocks'); }}
                className="hover:text-primary transition-colors bg-white px-3 py-1 rounded-full border border-[#E5EAF2]"
              >
                Dreadlocks
              </button>
            </div>
          </motion.div>

          {/* Right Hero Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-premium bg-slate-100 border-4 border-white">
              <img
                className="w-full h-full object-cover"
                alt="Modern barbershop interior in Nigeria"
                src="/images/barber-black-1.png"
              />
            </div>

            {/* Floating Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-5 sm:-bottom-6 -left-3 sm:-left-6 bg-white p-4 sm:p-5 rounded-2xl shadow-card flex items-center gap-3.5 border border-[#E5EAF2]"
            >
              <div className="size-11 rounded-xl bg-[#EFF5FF] text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl font-bold">verified</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-navy">Verified Professionals</span>
                <span className="text-xs text-slate-500">Over 500+ active shops across Nigeria</span>
                <div className="flex items-center text-amber-500 mt-1 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-xs"
                      style={{ fontVariationSettings: '"FILL" 1' }}
                    >
                      star
                    </span>
                  ))}
                  <span className="text-[11px] font-semibold text-slate-700 ml-1">4.9 / 5</span>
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