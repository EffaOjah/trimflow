import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { id: 1, title: "1. Discover", description: "Browse hundreds of verified barbershops and top-tier haircut styles across Nigeria.", icon: "explore" },
  { id: 2, title: "2. Choose", description: "Pick your favorite style and select a barber based on ratings, portfolio, and location.", icon: "ads_click" },
  { id: 3, title: "3. Book", description: "Schedule your appointment instantly with real-time availability and easy online payments.", icon: "event_available" },
];

const HowItWorks = () => {
  return (
    <section className="w-full py-24 bg-[#fcfdff] border-y border-slate-100/30">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">How it Works</h2>
          <p className="text-slate-500 font-medium">Get your dream haircut in three simple steps</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <motion.div 
              key={step.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="flex flex-col items-center text-center group"
            >
              <motion.div 
                whileHover={{ y: -8, scale: 1.05 }}
                className="size-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-primary/30 transition-shadow hover:shadow-primary/50"
              >
                <span className="material-symbols-outlined text-3xl">{step.icon}</span>
              </motion.div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{step.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
