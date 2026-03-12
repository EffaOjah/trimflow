import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AreYouABarber = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 mb-20 relative">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-12 lg:p-24 shadow-2xl shadow-slate-200"
      >
        {/* Decorative background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]"
          ></motion.div>
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, -5, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px]"
          ></motion.div>
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 border border-primary/20">Partner Program</span>
            <h2 className="text-4xl lg:text-7xl font-bold text-white leading-[1.1] mb-8 tracking-tight">
              Are You a <br /><span className="text-primary">Barber?</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed font-medium max-w-md">
              Join Nigeria's fastest-growing barber marketplace. Manage your bookings and get discovered by thousands of clients.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/business" target="_blank" rel="noopener noreferrer">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-white font-bold px-10 py-5 rounded-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-primary/40 active:scale-95"
                >
                  Join Now
                </motion.button>
              </Link>
              <Link to="/business" target="_blank" rel="noopener noreferrer">
                <motion.button 
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.2)" }}
                  className="bg-white/10 backdrop-blur-md text-white border border-white/10 font-bold px-10 py-5 rounded-2xl transition-all"
                >
                  Learn More
                </motion.button>
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative max-w-sm mx-auto lg:max-w-none w-full"
          >
             <div className="aspect-square rounded-[2rem] overflow-hidden border-8 border-white/5 shadow-2xl">
                <img 
                  src="/images/barber-black-2.png" 
                  alt="Barber working" 
                  className="w-full h-full object-cover"
                />
             </div>
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 1, duration: 0.5 }}
               className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-2xl scale-110 border border-slate-100"
             >
                <div className="flex items-center gap-3">
                  <div className="size-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">trending_up</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Growth</p>
                    <p className="text-sm font-bold text-slate-900">+124% Reach</p>
                  </div>
                </div>
             </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AreYouABarber;
