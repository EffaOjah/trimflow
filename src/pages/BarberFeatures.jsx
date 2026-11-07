import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BarberNavbar from '../components/BarberNavbar';
import BarberFooter from '../components/BarberFooter';

const BarberFeatures = () => {
  const [showModal, setShowModal] = useState(false);
  const [formStep, setFormStep] = useState('form');

  useEffect(() => {
    document.title = "Kuttly Business - Precision Tools for Master Barbers";
  }, []);

  const features = [
    {
      title: 'Precision Scheduling',
      icon: 'calendar_month',
      desc: 'Real-time slot management with automated conflict resolution. Let your clients book 24/7 without the headache of overlaps.',
      details: ['Automated reminders', 'Custom buffer times', 'Multi-barber sync', 'No-show protection'],
      img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Talent Showcase',
      icon: 'content_cut',
      desc: 'A dedicated portfolio that lives where your clients are. High-resolution galleries designed to make your work pop.',
      details: ['Categorized styles', 'Client transformations', 'Direct booking from photo', 'Social media integration'],
      img: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Financial Intelligence',
      icon: 'payments',
      desc: 'Know exactly where your business stands. Detailed revenue analytics and expense tracking built for Nigerian entrepreneurs.',
      details: ['Daily/Monthly reports', 'Expense categorization', 'Payout tracking', 'Tax-ready exports'],
      img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Client CRM',
      icon: 'groups',
      desc: 'Turn one-time walk-ins into life-long regulars. Track history, preferences, and automate loyalty rewards.',
      details: ['Client history tags', 'Preference notes', 'Automated birthday offers', 'Direct messaging'],
      img: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="bg-slate-900 min-h-screen font-display text-white">
      <BarberNavbar onJoinWaitlist={() => setShowModal(true)} />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 md:px-20 lg:px-40 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-8"
          >
            Ultimate Barber Toolkit
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-8"
          >
            Tools Built for the <br /> <span className="text-primary italic">Modern Craft.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto"
          >
            Every feature is designed to remove friction from your business so you can focus on what you do best: The Art of Grooming.
          </motion.p>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="py-20">
        {features.map((feature, idx) => (
          <div key={idx} className={`py-24 px-6 md:px-20 lg:px-40 border-b border-white/5 ${idx % 2 === 1 ? 'bg-slate-950' : ''}`}>
            <div className={`max-w-7xl mx-auto flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 lg:gap-32`}>
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 1 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 space-y-8"
              >
                <div className="size-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">{feature.title}</h2>
                <p className="text-lg text-slate-400 leading-relaxed font-medium">{feature.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {feature.details.map((detail, dIdx) => (
                     <li key={dIdx} className="flex items-center gap-3 text-sm font-bold text-slate-300">
                        <span className="material-symbols-outlined text-primary text-lg">verified</span>
                        {detail}
                     </li>
                   ))}
                </ul>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex-1 relative group"
              >
                <div className="absolute inset-0 bg-primary/20 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
                   <img src={feature.img} alt={feature.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </div>
        ))}
      </section>

      {/* Final CTA */}
      <section className="py-40 px-6 md:px-20 lg:px-40 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[150px] rounded-full"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Elevate Your Standard.</h2>
          <p className="text-xl text-slate-400 font-medium mb-12">Join the elite network of Nigerian barbers scaling their business with Kuttly Business.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setShowModal(true)}
              className="px-10 py-5 bg-primary text-white font-bold rounded-2xl shadow-2xl shadow-primary/40 hover:bg-blue-700 transition-all"
            >
              Claim Free Beta Access
            </button>
            <button className="px-10 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      <BarberFooter />

      {/* Waitlist Modal (Reused) */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xl"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 text-slate-900"
            >
              <button 
                onClick={() => { setShowModal(false); setFormStep('form'); }}
                className="absolute top-8 right-8 size-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>

              <div className="p-12">
                {formStep === 'form' ? (
                  <div className="space-y-8">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4">
                        Elite Access
                      </div>
                      <h2 className="text-3xl font-bold text-slate-900 tracking-tighter">Join the Waitlist</h2>
                      <p className="text-slate-500 font-medium mt-2">Become one of the first 1,000 master barbers to scale with Kuttly Business.</p>
                    </div>

                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setFormStep('success'); }}>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Full Name</label>
                          <input required type="text" placeholder="John Doe" className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none font-bold text-slate-800 transition-all placeholder:text-slate-300" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Shop Name</label>
                          <input required type="text" placeholder="Gents Grooming" className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none font-bold text-slate-800 transition-all placeholder:text-slate-300" />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Work Email</label>
                        <input required type="email" placeholder="john@example.com" className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none font-bold text-slate-800 transition-all placeholder:text-slate-300" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Phone</label>
                          <input required type="tel" placeholder="+234..." className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none font-bold text-slate-800 transition-all placeholder:text-slate-300" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">City</label>
                          <input required type="text" placeholder="Lagos" className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none font-bold text-slate-800 transition-all placeholder:text-slate-300" />
                        </div>
                      </div>

                      <div className="pt-4">
                        <button type="submit" className="w-full h-16 bg-primary text-white font-bold rounded-2xl shadow-2xl shadow-primary/30 hover:bg-blue-700 transition-all">
                          Claim My Early Access
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12"
                  >
                    <div className="size-24 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-8">
                      <span className="material-symbols-outlined text-5xl">check_circle</span>
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tighter mb-4">You're on the list!</h2>
                    <p className="text-slate-500 font-medium mb-12">We'll reach out shortly to help you set up your professional Barber Empire.</p>
                    <button 
                      onClick={() => { setShowModal(false); setFormStep('form'); }}
                      className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm uppercase tracking-widest"
                    >
                      Back to Page
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BarberFeatures;
