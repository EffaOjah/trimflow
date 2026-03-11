import React from 'react';
import BookingWidget from '../components/BookingWidget';

const services = [
  { id: 1, title: "Classic Haircut", description: "Precision cut including wash & style", duration: "45 mins", price: "₦5,000", icon: "content_cut" },
  { id: 2, title: "Beard Trim & Shape", description: "Hot towel shave and beard grooming", duration: "30 mins", price: "₦3,500", icon: "face" },
  { id: 3, title: "Executive Package", description: "Haircut, Beard, Facial and Scalp Massage", duration: "90 mins", price: "₦12,000", icon: "flare" },
];

const BarberProfile = () => {
  return (
    <main className="flex-1 flex flex-col items-center bg-white">
      <div className="w-full max-w-7xl px-4 md:px-10 py-8">
        {/* Banner Section */}
        <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-[2rem] shadow-2xl">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%), url("/images/team-1.png")`
            }}
          ></div>
          <div className="absolute bottom-10 left-10 text-white">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">The Fade Room Lagos</h1>
              <span className="material-symbols-outlined text-primary text-3xl fill-1" style={{ fontVariationSettings: '"FILL" 1' }}>verified</span>
            </div>
            <p className="flex items-center gap-2 text-white/80 font-medium">
              <span className="material-symbols-outlined text-xl">location_on</span>
              Lekki Phase 1, Lagos State
            </p>
          </div>
        </div>

        {/* Profile Header Card */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-10 gap-8 border-b border-slate-100">
          <div className="flex items-center gap-8">
            <div className="size-24 rounded-2xl overflow-hidden bg-slate-100 border-4 border-white shadow-xl -mt-16 relative z-10 transition-transform hover:scale-105 duration-300">
              <img
                className="w-full h-full object-cover"
                src="/images/hero-barber.png"
                alt="Logo"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-yellow-500 flex items-center">
                  <span className="material-symbols-outlined text-xl fill-1" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  <span className="text-slate-900 font-bold text-lg ml-1">4.9</span>
                </span>
                <span className="text-slate-400 font-bold text-sm">(1.2k+ reviews)</span>
              </div>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
                Premium Haircuts & Grooming
              </p>
            </div>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-none bg-primary text-white px-10 py-4 rounded-xl font-bold transition-all hover:bg-blue-700 shadow-xl shadow-primary/20">
              Book Appointment
            </button>
            <button className="p-4 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center">
              <span className="material-symbols-outlined">chat_bubble</span>
            </button>
          </div>
        </div>

        {/* Detailed Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mt-12 pb-20">
          <div className="lg:col-span-2 space-y-12">
            {/* Tabs Navigation */}
            <div className="flex border-b border-slate-100 gap-10 overflow-x-auto no-scrollbar">
              {['Services', 'Portfolios', 'Reviews', 'About'].map((tab, i) => (
                <button
                  key={tab}
                  className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all ${i === 0 ? 'border-b-4 border-primary text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Popular Services Section */}
            <section>
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <span className="w-2 h-8 bg-primary rounded-full"></span>
                Popular Services
              </h3>
              <div className="space-y-4">
                {services.map((service) => (
                  <div key={service.id} className="group p-6 rounded-2xl border border-slate-100 bg-white hover:border-primary/30 hover:shadow-xl hover:shadow-slate-100 transition-all cursor-pointer flex justify-between items-center">
                    <div className="flex gap-6">
                      <div className="size-16 rounded-2xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg mb-1">{service.title}</h4>
                        <p className="text-slate-500 text-sm mb-2">{service.description}</p>
                        <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold uppercase text-slate-500 tracking-widest">{service.duration}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{service.price}</p>
                      <button className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Add <span className="material-symbols-outlined text-sm">add</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* About Section */}
            <section className="bg-slate-50 p-10 rounded-[2.5rem]">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                 <span className="w-2 h-8 bg-primary rounded-full"></span>
                About the Shop
              </h3>
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                Welcome to The Fade Room Lagos, where modern style meets classic grooming excellence. Since 2018, we've been the premier destination for discerning gentlemen in Lekki. Our master barbers specialize in razor-sharp fades and traditional grooming.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Free Wi-Fi', 'AC & Music', 'Card Payments', 'Free Parking'].map(tag => (
                  <span key={tag} className="px-5 py-2 bg-white text-slate-900 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <BookingWidget />
          </div>
        </div>
      </div>
    </main>
  );
};

export default BarberProfile;
