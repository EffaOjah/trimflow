import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import BarberNavbar from '../components/BarberNavbar';
import BarberFooter from '../components/BarberFooter';

const BarberLanding = () => {
  const { hash } = useLocation();
  const [activeTab, setActiveTab] = useState('All Styles');
  const [showModal, setShowModal] = useState(false);
  const [formStep, setFormStep] = useState('form'); // 'form' or 'success'

  // Handle hash scroll on mount or hash change
  React.useEffect(() => {
    document.title = "TrimFlow Pro - Scale Your Barbering Business";
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Small timeout to allow AnimatedPage to start mounting
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  const portfolioStyles = [
    { title: 'Textured Skin Fade', author: 'Tunde\'s Grooming', category: 'Fades', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARVam1XJMiG4u4TiOym7_ZGCKB_xJ1IVUOeo2GZsMtqR36QnvNv0J76ckBU3wtUdylwhUdxWCjeYTJ9K8Hd65RzWtMqHW0fOAzVGap9eTzvdEIbjORRQz-Zyu8C2zkNEQfEFzhWFYll0uVYfKQIMXu2PI1E8E7TOwlOiPtPsHY5n94_82PLzD5ty27Z1EDh30WsNs0X9Vrh-Y5Z1nKKwe8RmFHuNjFwVauYRC8BAM1zg7SNi354-Mr6xfJgAINtOGL-cPewjkyEAIH' },
    { title: 'Dreadlock Maintenance', author: 'Stylz Empire', category: 'Dreadlocks', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHnExzFliDajG6gPe6rHjx2gQo9nKF58WWdYk-6ytXZkM-ygxWc5ZAWtj9X_yS8bFB66qHwk_Txmx7cLmTT7Ob6AlqTanF6tlXlz4udgoDMMItS9KPZhhKzZDpXDK6A-YergUf0qJTEy4BWKay06aQ4JcNvj1nR24KoEabMEQHq0iynq2vDcYv16kMIymtYUoixZiPpRNlHyPicck63feViS3U8SaoozExe9joTqqQrwBmxyw7blLR08yaUMkRSucmcpXXcZv5ysjk' },
    { title: 'Beard Sculpting', author: 'The Sharp One', category: 'Beard Trim', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_1Lvj6wWaTlUOnJaZH5ABo8132WAH0PP82wF7RtxJNI5AIVyLgdkUG70AG2eEUvld9dAbU6QYZnghgf3XYWmHvfx3Y7Pyv9-fL34iHDLIfrF3Jh-XmOLuSVan0cRPVYTiwFj1eJRx5yfT6C2-C1tS3QEF7qkWcSiXGlzwX3a7bFEswX1J-YFdASvLOt03vNuXz8bCKR0DoTW876oXsuf3Q3rJraFEjFxvwAMvAEviSHWIAanStzUuURRQCXV3IHeMtFza_oVRqR2a' },
    { title: 'Burst Fade', author: 'King\'s Palace', category: 'Fades', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZET7y6rd8q3GlkQ5tJZowN6nHf0Onh3YeTf3dYNi7HuPrKJ9Cmdo2ibFfc_sz9A6qCc0XadrwdlcZJxbiEJVpoCC4ACuu8zXuqpXspvY6hu7Ig06GkcA5LS5ZEexrG3kevpuGJoH2S_4QwdzOff-YE_ANBm-Izaq0-4o50kLWDWeKsD52uOCTQLe292Nan1bc5xCsS5h82HMqKpp4M-EYiosFNvefMr6BJnFPOWhbH7WAnlmaVjnrQlb6sJC4wigQwWQBqYBxhiJs' }
  ];

  const filteredPortfolio = activeTab === 'All Styles' 
    ? portfolioStyles 
    : portfolioStyles.filter(item => item.category === activeTab);

  return (
    <div className="bg-[#fafbff] min-h-screen font-display text-slate-900">
      <BarberNavbar onJoinWaitlist={() => setShowModal(true)} />
      {/* 1. HERO SECTION - Dark & Textured */}
      <section className="relative pt-32 pb-40 px-6 md:px-20 lg:px-40 overflow-hidden bg-slate-900">
        {/* Subtle 'Hair/Texture' Background Effect */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        
        {/* Decorative Barber Poles / Lines */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Trusted by 500+ Nigerian Shop Owners
            </div>
            <h1 className="text-3xl md:text-6xl font-bold text-white leading-[1] tracking-tighter">
              The Smart Way <br /> to Build Your <span className="text-primary italic">Empire.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-xl font-medium leading-relaxed">
              Streamline your booking, showcase your portfolio, and grow your business with Nigeria's most premium barber management platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
              <div className="flex-1 relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">mail</span>
                <input 
                  type="email" 
                  placeholder="Enter your work email" 
                  className="w-full h-16 pl-12 pr-6 rounded-2xl bg-white/5 border border-white/10 text-white focus:bg-white/10 focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold outline-none placeholder:text-slate-600"
                />
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowModal(true)}
                className="h-16 px-10 bg-primary text-white font-bold rounded-2xl shadow-2xl shadow-primary/40 hover:bg-blue-700 transition-all whitespace-nowrap"
              >
                Get Early Access
              </motion.button>
            </div>
            <div className="flex items-center gap-4 pt-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="size-8 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=barber${i}`} alt="user" />
                  </div>
                ))}
              </div>
              Join the future of professional grooming
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex-1 relative"
          >
            {/* Premium Dashboard Mockup with Dark Contrast */}
            <div className="relative bg-white rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden aspect-[4/4] flex flex-col p-10 transform lg:rotate-2">
               <div className="flex justify-between items-start mb-8">
                 <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Revenue</p>
                   <h3 className="text-3xl font-bold text-slate-800 tracking-tighter">₦842,000</h3>
                 </div>
                 <div className="flex gap-1 h-8 items-end">
                    {[40, 60, 30, 90, 50].map((h, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        className={`w-4 rounded-t-sm ${i === 3 ? 'bg-primary' : 'bg-primary/20'}`}
                      />
                    ))}
                 </div>
               </div>
               <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Upcoming</p>
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-sm">calendar_today</span>
                      </div>
                      <span className="text-xs font-bold text-slate-800">Fade Cut</span>
                    </div>
                 </div>
                 <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Efficiency</p>
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                        <span className="material-symbols-outlined text-sm">trending_up</span>
                      </div>
                      <span className="text-xs font-bold text-slate-800">+12.5%</span>
                    </div>
                 </div>
               </div>
               <div className="flex-1 bg-slate-900 rounded-[2rem] p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-full bg-primary/20 blur-3xl rounded-full"></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Client Retention</p>
                      <span className="text-xs font-bold text-primary">75%</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                       <motion.div animate={{ width: '75%' }} className="h-full bg-primary" />
                    </div>
                    <div className="flex gap-4 mt-6 text-[10px] font-bold uppercase tracking-widest opacity-60">
                       <div className="flex items-center gap-1.5"><div className="size-1.5 rounded-full bg-primary"></div>Regulars</div>
                       <div className="flex items-center gap-1.5"><div className="size-1.5 rounded-full bg-white/20"></div>New</div>
                    </div>
                  </div>
               </div>
            </div>
            
            {/* Floating Badges */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4 }}
               className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 flex items-center gap-3"
            >
               <div className="size-3 rounded-full bg-emerald-500 animate-pulse"></div>
               <span className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Live in Calabar</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. EMPOWER SECTION - Targetting Sample 2 */}
      <section className="py-32 px-6 md:px-20 lg:px-40 bg-[#fafbff]">
        <div className="max-w-7xl mx-auto text-center mb-20 space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-800 tracking-tighterer">Empower Your Barbering Business</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            The all-in-one platform for Nigerian barbers to manage bookings, showcase talent, and scale effortlessly.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
           {[
             { title: 'Create Your Profile', icon: 'person_add', desc: 'Set up your digital shopfront. List your services, prices, and location in minutes.' },
             { title: 'Automate Your Schedule', icon: 'calendar_month', desc: 'Let clients book 24/7. Manage your availability and reduce no-shows with reminders.' },
             { title: 'Grow Your Brand', icon: 'trending_up', desc: 'Gain insights into your revenue, client loyalty, and top-performing services.' }
           ].map((item, idx) => (
             <motion.div 
               key={idx}
               whileHover={{ y: -8 }}
               className="p-10 rounded-[3rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all text-left"
             >
                <div className="size-16 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-8">
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">{item.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed italic">{item.desc}</p>
             </motion.div>
           ))}
        </div>
      </section>

      {/* 3. MASTER SHOWCASE - Hall of Fame Experience */}
      <section id="showcase" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tighter mb-4">The TrimFlow Hall of Fame</h2>
            <p className="text-lg text-slate-500 font-medium italic">Witness the elite standard of grooming powered by our platform. These aren't just cuts; they're empires in the making.</p>
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-start md:items-end gap-3"
          >
            <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-600 px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest border border-emerald-500/20">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              Live Marketplace
            </div>
            <Link 
              to="/explore"
              className="px-8 py-4 bg-slate-50 rounded-2xl text-slate-800 font-bold border border-slate-100 flex items-center gap-2 hover:bg-slate-100 transition-all uppercase text-[10px] tracking-widest"
            >
              Explore Full Network <span className="material-symbols-outlined text-sm">north_east</span>
            </Link>
          </motion.div>
        </div>

        {/* Immersive Scrolling Gallery */}
        <div className="relative space-y-8">
          {/* Row 1: Fast Auto-Scroll */}
          <div className="flex gap-6 overflow-hidden select-none">
            <motion.div 
              animate={{ x: [0, -1000] }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              className="flex gap-6 flex-nowrap"
            >
              {[...portfolioStyles, ...portfolioStyles].map((item, idx) => (
                <div key={idx} className="w-[300px] md:w-[400px] aspect-[4/5] rounded-[3rem] overflow-hidden bg-slate-100 group relative shadow-xl shadow-slate-200/50">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-10 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-white font-bold text-xl mb-1">{item.title}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-primary text-[10px] font-bold uppercase tracking-widest">by {item.author}</span>
                      <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-bold text-white uppercase">Profile Link</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Spotlight Section - High Density Feature */}
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Feature 1: The Master Profile */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="p-12 rounded-[4rem] bg-slate-900 text-white relative overflow-hidden flex flex-col md:flex-row gap-10 border border-white/5"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px]"></div>
                <div className="w-full md:w-1/2 aspect-square rounded-[2.5rem] overflow-hidden border border-white/10">
                  <img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=600" alt="Master" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-center space-y-6">
                  <div>
                    <span className="text-primary text-[10px] font-bold uppercase tracking-widest mb-2 block italic">Featured Master Barber</span>
                    <h4 className="text-3xl font-bold tracking-tighter">Oladimeji’s Cuts</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                        <span className="material-symbols-outlined text-lg">trending_up</span>
                      </div>
                      <span className="text-sm font-medium text-slate-300">Grew revenue by 85% with Pro</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-lg">public</span>
                      </div>
                      <span className="text-sm font-medium text-slate-300">trimflow.pro/oladimeji</span>
                    </div>
                  </div>
                  <button className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold text-xs uppercase tracking-widest transition-all hover:bg-primary hover:text-white mt-4">
                    View Empire
                  </button>
                </div>
              </motion.div>

              {/* Feature 2: Client View Mockup */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="p-12 rounded-[4rem] bg-white border border-slate-100 shadow-2xl shadow-slate-200/50 flex flex-col md:flex-row gap-10"
              >
                <div className="w-full md:w-1/2 relative">
                  {/* Phone Mockup Representation */}
                  <div className="aspect-[9/16] bg-slate-900 rounded-[2.5rem] border-4 border-slate-800 p-4 relative overflow-hidden">
                    <div className="w-16 h-1 bg-slate-800 rounded-full mx-auto mb-6"></div>
                    <div className="space-y-4">
                      <div className="size-12 rounded-full bg-white/10 mx-auto"></div>
                      <div className="h-2 w-20 bg-white/10 mx-auto rounded"></div>
                      <div className="grid grid-cols-3 gap-2 mt-8">
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className={`aspect-square rounded-lg ${i === 2 ? 'bg-primary' : 'bg-white/5'}`}></div>
                        ))}
                      </div>
                      <div className="mt-8 space-y-2">
                         <div className="h-10 w-full bg-primary/20 rounded-xl"></div>
                         <div className="h-10 w-full bg-primary rounded-xl"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-center space-y-6">
                  <div>
                    <span className="text-primary text-[10px] font-bold uppercase tracking-widest mb-2 block italic">Elite Experience</span>
                    <h4 className="text-3xl font-bold tracking-tighter text-slate-900">Your Client’s New Home.</h4>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">Give your customers a frictionless booking experience that mirrors the quality of your cuts. High-end, fast, and professional.</p>
                  <ul className="space-y-3">
                     {['One-tap booking', 'Instant payments', 'Loyalty cards'].map(f => (
                       <li key={f} className="flex items-center gap-2 text-[10px] font-bold text-slate-800 border-b border-slate-50 pb-2">
                         <span className="material-symbols-outlined text-primary text-sm">verified</span>
                         {f.toUpperCase()}
                       </li>
                     ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PREMIUM PRICING - New Section */}
      <section id="pricing" className="py-32 px-6 md:px-20 lg:px-40 bg-[#fafbff] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden opacity-50">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold text-slate-800 tracking-tighter">Premium Plans for Master Barbers</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed italic">
              Scale your business with professional tools designed for the modern grooming industry.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {/* Basic Plan */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-10 rounded-[3rem] bg-white border border-slate-100 shadow-sm flex flex-col relative overflow-hidden"
            >
              <div className="absolute -top-1 -right-1 bg-slate-100 text-slate-500 text-[8px] font-bold uppercase tracking-widest px-4 py-3 rotate-45 translate-x-4 -translate-y-2">Beta</div>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-800 mb-2">Basic</h3>
                <p className="text-slate-500 text-sm font-medium">Perfect for solo barbers</p>
              </div>
              <div className="mb-10 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-slate-800 tracking-tighter">₦0</span>
                <span className="text-slate-400 font-bold text-sm uppercase">/ Beta</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                {[
                  'Digital Portfolio',
                  'Basic Booking System',
                  'Revenue Tracking',
                  'Email Support'
                ].map(feat => (
                  <li key={feat} className="flex items-center gap-3 text-slate-600 font-medium text-sm">
                    <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                    {feat}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setShowModal(true)}
                className="w-full py-5 rounded-2xl border-2 border-slate-100 text-slate-800 font-bold hover:bg-slate-50 transition-all"
              >
                Claim Free Access
              </button>
            </motion.div>

            {/* Pro Plan */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-10 rounded-[3rem] bg-slate-900 border border-primary/20 shadow-2xl shadow-primary/20 relative flex flex-col transform lg:-translate-y-4"
            >
              <div className="absolute top-6 right-8 flex gap-2">
                <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">Early Access</span>
              </div>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">TrimFlow Pro</h3>
                <p className="text-slate-400 text-sm font-medium">For growing shops</p>
              </div>
              <div className="mb-10 flex items-baseline gap-1">
                <span className="text-5xl font-bold text-white tracking-tighter">Free</span>
                <span className="text-slate-500 font-bold text-sm uppercase">/ Limited Time</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                {[
                  'Advanced Booking & AI Slots',
                  'Automated Client Reminders',
                  'Custom Marketplace Listing',
                  'Inventory Management',
                  'Priority 24/7 Support',
                  'Multi-barber Staff Access'
                ].map(feat => (
                  <li key={feat} className="flex items-center gap-3 text-slate-300 font-medium text-sm">
                    <span className="material-symbols-outlined text-sm text-primary">verified</span>
                    {feat}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setShowModal(true)}
                className="w-full py-5 rounded-2xl bg-primary text-white font-bold shadow-xl shadow-primary/40 hover:bg-blue-700 transition-all"
              >
                Join Pro Beta
              </button>
            </motion.div>

            {/* Elite Plan */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-10 rounded-[3rem] bg-white border border-slate-100 shadow-sm flex flex-col"
            >
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-800 mb-2">Elite</h3>
                <p className="text-slate-500 text-sm font-medium">Franchise & Enterprise</p>
              </div>
              <div className="mb-10 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-slate-800 tracking-tighter">₦0</span>
                <span className="text-slate-400 font-bold text-sm uppercase">/ Beta</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                {[
                  'Everything in Pro+',
                  'Multi-location Dashboard',
                  'Custom Branding Options',
                  'Dedicated Account Manager',
                  'API Access for POS'
                ].map(feat => (
                  <li key={feat} className="flex items-center gap-3 text-slate-600 font-medium text-sm">
                    <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                    {feat}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setShowModal(true)}
                className="w-full py-5 rounded-2xl border-2 border-slate-100 text-slate-800 font-bold hover:bg-slate-50 transition-all"
              >
                Join Elite Beta
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. VOICES OF THE CRAFT - Targetting Sample 2 */}
      <section id='testimonials' className="py-32 px-6 md:px-20 lg:px-40 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40%] h-full bg-primary/20 blur-[150px]"></div>
        <div className="absolute bottom-0 left-0 w-[40%] h-full bg-blue-600/10 blur-[150px]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24 space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighterer">Voices of the Craft</h2>
            <p className="text-slate-400 max-w-2xl mx-auto font-medium text-lg leading-relaxed">
              Hear from barbers who transformed their business with TrimFlow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             {[
               { name: 'Chidi Okafor', role: 'Owner, Lagos Gents', text: "Since moving to TrimFlow, my booking efficiency improved by 40%. No more 'who is next' confusion in the shop. The clients love it!" },
               { name: 'Femi Adebayo', role: 'Master Barber, Abuja', text: "The portfolio feature is a game changer. I've gained so many premium clients just by showcasing my work through my TrimFlow link." },
               { name: 'Ibrahim Musa', role: 'Ibro\'s Cut, Port Harcourt', text: "Managing my schedule used to be a headache. Now, it's all automated. I focus 100% on the art of cutting hair while the app handles the rest." }
             ].map((voice, idx) => (
               <motion.div 
                 key={idx}
                 whileHover={{ y: -10 }}
                 className="p-12 rounded-[3.5rem] bg-white/5 border border-white/10 backdrop-blur-md"
               >
                  <div className="flex items-center gap-4 mb-8">
                     <div className="size-14 rounded-full border-2 border-primary/40 overflow-hidden bg-slate-800">
                        <img src={`https://ui-avatars.com/api/?name=${voice.name}&background=135bec&color=fff&bold=true`} alt={voice.name} />
                     </div>
                     <div>
                        <h4 className="font-bold text-lg">{voice.name}</h4>
                        <p className="text-[10px] font-black uppercase tracking-widest text-primary opacity-80">{voice.role}</p>
                     </div>
                  </div>
                  <blockquote className="text-slate-400 font-medium italic leading-relaxed mb-8">
                    "{voice.text}"
                  </blockquote>
                  <div className="flex text-yellow-500 gap-1">
                     {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-sm">star</span>)}
                  </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* 5. READY TO SCALE - Compact & Textured */}
      <section className="py-20 px-6 md:px-20 lg:px-40 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto rounded-[3.5rem] bg-slate-900 p-10 lg:p-16 text-center text-white relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] border border-white/5"
        >
          {/* Subtle 'Hair/Texture' Background Effect */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -ml-32 -mb-32"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tighter leading-tight">Ready to scale your <br /> barbering career?</h2>
            <p className="text-slate-400 text-lg mb-10 font-medium leading-relaxed">Join 1,000+ top Nigerian barbers using TrimFlow to dominate their local market.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
               <motion.button 
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 onClick={() => setShowModal(true)}
                 className="px-8 py-4 bg-primary text-white rounded-2xl font-bold text-base shadow-xl shadow-primary/20 transition-all hover:bg-blue-700"
               >
                 Get Started Now
               </motion.button>
               <motion.button 
                 whileHover={{ border: '2px solid white', backgroundColor: 'rgba(255,255,255,0.05)' }}
                 className="px-8 py-4 bg-transparent border-2 border-white/10 text-white rounded-2xl font-bold text-base transition-all"
               >
                 Book a Demo
               </motion.button>
            </div>
            <p className="mt-8 text-[10px] font-bold opacity-40 uppercase tracking-[0.2em] flex items-center justify-center gap-2">
               <span className="material-symbols-outlined text-sm">verified_user</span> 
               14-Day Free Trial • No commitment
            </p>
          </div>
        </motion.div>
      </section>
      <BarberFooter />

      {/* Waitlist Modal */}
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
              className="relative w-full max-w-xl bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100"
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
                      <p className="text-slate-500 font-medium mt-2">Become one of the first 1,000 master barbers to scale with TrimFlow Pro.</p>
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
                        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-6 flex items-center justify-center gap-2">
                          <span className="material-symbols-outlined text-sm">verified_user</span> 
                          No credit card required • Join 1,200+ barbers
                        </p>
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

export default BarberLanding;
