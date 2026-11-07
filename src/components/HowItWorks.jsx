import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: "01",
    title: "Discover trusted barbers",
    description: "Search by neighborhood, explore real portfolios, and compare verified customer reviews.",
    icon: "explore"
  },
  {
    number: "02",
    title: "Choose service & time",
    description: "Select the haircut or grooming service you need with upfront, transparent pricing.",
    icon: "event_available"
  },
  {
    number: "03",
    title: "Book with confidence",
    description: "Lock in your appointment instantly. No more waiting aimlessly in crowded shops.",
    icon: "task_alt"
  },
];

const HowItWorks = () => {
  return (
    <section className="w-full py-16 sm:py-20 bg-[#F7F9FC] border-y border-[#E5EAF2]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-2 block">
            Simple booking
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight font-heading">
            How Kuttly works
          </h2>
          <p className="text-slate-600 mt-2 text-base">
            Get your next haircut without the hassle in three simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-7 border border-[#E5EAF2] shadow-subtle hover:shadow-card transition-all relative flex flex-col items-start"
            >
              <div className="flex items-center justify-between w-full mb-6">
                <div className="size-12 bg-[#EFF5FF] text-primary rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">{step.icon}</span>
                </div>
                <span className="text-2xl font-bold text-slate-300 font-heading">
                  {step.number}
                </span>
              </div>
              <h3 className="text-lg font-bold text-navy mb-2 font-heading">
                {step.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;