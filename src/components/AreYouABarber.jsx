import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AreYouABarber = () => {
  const businessUrl = import.meta.env.VITE_BUSINESS_URL || 'http://localhost:5174';
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
      <div className="relative overflow-hidden rounded-3xl bg-navy p-8 sm:p-12 lg:p-16 text-white shadow-premium">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-5 rounded-full bg-white/10 text-primary-light border border-white/15 text-xs font-semibold">
              <span className="material-symbols-outlined text-sm">storefront</span>
              Kuttly for Business
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5 font-heading text-white">
              Own a barbershop or work as an independent barber?
            </h2>

            <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed max-w-lg">
              Manage your bookings, showcase your portfolio to local clients, and fill empty chair slots without stress.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <a href={businessUrl}>
                <button className="bg-primary hover:bg-[#1048bc] text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-md hover:-translate-y-0.5 active:translate-y-0 text-sm">
                  List your business
                </button>
              </a>
              <a href={`${businessUrl}/features`}>
                <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-6 py-3.5 rounded-xl transition-all text-sm">
                  Explore business tools
                </button>
              </a>
            </div>
          </motion.div>

          {/* Right Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl">
              <img
                src="/images/barber-black-2.png"
                alt="Nigerian barber at work"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 -left-4 sm:bottom-4 sm:left-4 bg-white text-navy p-4 rounded-xl shadow-lg border border-[#E5EAF2] flex items-center gap-3">
              <div className="size-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-xl">trending_up</span>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Monthly shop bookings</p>
                <p className="text-sm font-bold text-navy">+40% average increase</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AreYouABarber;