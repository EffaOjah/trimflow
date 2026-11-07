import React, { useState } from 'react';
import BookingWidget from '../components/BookingWidget';

const services = [
  { id: 1, title: "Classic Haircut", description: "Precision taper or fade, wash, blow dry and styling", duration: "45 mins", price: "₦5,000", icon: "content_cut" },
  { id: 2, title: "Beard Trim & Shape", description: "Hot towel compress, razor sharp line-up and beard balm", duration: "30 mins", price: "₦3,500", icon: "face" },
  { id: 3, title: "Executive Grooming Package", description: "Signature Haircut, Beard Sculpt, Facial Scrub and Scalp Massage", duration: "90 mins", price: "₦12,000", icon: "flare" },
  { id: 4, title: "Hair Coloring & Tint", description: "Semi-permanent or permanent black/brown tint and styling", duration: "40 mins", price: "₦4,000", icon: "brush" },
];

const portfolio = [
  { id: 1, title: "High Skin Fade", img: "/images/style-1.png" },
  { id: 2, title: "Beard Sculpt & Sharp Line", img: "/images/style-2.png" },
  { id: 3, title: "Waves & Crisp Taper", img: "/images/style-3.png" },
  { id: 4, title: "Drop Fade with Textured Top", img: "/images/style-5.jpg" },
];

const reviews = [
  { id: 1, author: "Damilola Ade", rating: 5, date: "3 days ago", text: "Top-notch service in Lekki. The barber was prompt, hygienic, and gave me the crispest fade I've had in months." },
  { id: 2, author: "Kingsley Okafor", rating: 5, date: "2 weeks ago", text: "Clean shop, good air conditioning, and skilled staff. Booked on Kuttly and walked right in with no queue." },
  { id: 3, author: "Segun Balogun", rating: 4.8, date: "1 month ago", text: "Really impressed with the precision beard shape. Hot towel treatment was very relaxing." }
];

const BarberProfile = () => {
  const [activeTab, setActiveTab] = useState('Services');
  const [selectedService, setSelectedService] = useState(services[0]);

  React.useEffect(() => {
    document.title = "The Fade Room Lagos | Kuttly";
  }, []);

  return (
    <main className="flex-1 bg-[#F7F9FC] pb-20">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Banner Section */}
        <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden rounded-3xl shadow-card bg-navy">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(to top, rgba(17, 27, 53, 0.85) 0%, rgba(17, 27, 53, 0.2) 60%), url("/images/team-1.png")`
            }}
          ></div>
          <div className="absolute bottom-8 left-6 sm:left-8 text-white z-10 max-w-2xl">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight font-heading">
                The Fade Room Lagos
              </h1>
              <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: '"FILL" 1' }}>
                verified
              </span>
            </div>
            <p className="flex items-center gap-1.5 text-slate-200 text-sm font-medium">
              <span className="material-symbols-outlined text-base">location_on</span>
              Plot 14 Admiralty Way, Lekki Phase 1, Lagos
            </p>
          </div>
        </div>

        {/* Profile Header Info Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 px-2 gap-6 border-b border-[#E5EAF2]">
          <div className="flex items-center gap-5">
            <div className="size-20 rounded-2xl overflow-hidden bg-white border-2 border-[#E5EAF2] shadow-sm -mt-12 relative z-10">
              <img
                className="w-full h-full object-cover"
                src="/images/hero-barber.png"
                alt="The Fade Room Logo"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-amber-500 flex items-center">
                  <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  <span className="text-navy font-bold text-base ml-1">4.9</span>
                </span>
                <span className="text-slate-400 text-xs font-medium">(148 verified reviews)</span>
              </div>
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                Premium Barbershop & Men's Grooming
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="text-right hidden sm:block">
              <span className="text-xs text-slate-400 block font-medium">Opening hours</span>
              <span className="text-xs font-bold text-navy">Mon - Sat: 9:00 AM - 8:00 PM</span>
            </div>
            <a
              href="#booking-widget"
              className="bg-primary hover:bg-[#1048bc] text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
            >
              <span>Book appointment</span>
              <span className="material-symbols-outlined text-base">calendar_month</span>
            </a>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Tabs Navigation */}
            <div className="flex border-b border-[#E5EAF2] gap-6 overflow-x-auto no-scrollbar">
              {['Services', 'Portfolios', 'Reviews', 'About'].map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-sm font-semibold transition-all relative whitespace-nowrap ${
                      isActive
                        ? 'text-primary font-bold'
                        : 'text-slate-500 hover:text-navy'
                    }`}
                  >
                    {tab}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"></span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* TAB: Services */}
            {activeTab === 'Services' && (
              <section className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-navy font-heading">
                    Available services
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">Click to select service</span>
                </div>
                <div className="space-y-3">
                  {services.map((service) => {
                    const isSelected = selectedService?.id === service.id;
                    return (
                      <div
                        key={service.id}
                        onClick={() => setSelectedService(service)}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                          isSelected
                            ? 'border-primary bg-[#EFF5FF] shadow-sm'
                            : 'border-[#E5EAF2] bg-white hover:border-slate-300 shadow-subtle'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`size-12 rounded-xl flex items-center justify-center text-xl ${
                            isSelected ? 'bg-primary text-white' : 'bg-slate-100 text-primary'
                          }`}>
                            <span className="material-symbols-outlined">{service.icon}</span>
                          </div>
                          <div>
                            <h4 className="font-bold text-navy text-base mb-0.5 font-heading">
                              {service.title}
                            </h4>
                            <p className="text-slate-600 text-xs sm:text-sm mb-1.5">{service.description}</p>
                            <span className="inline-block text-[11px] font-medium text-slate-500 bg-white/70 px-2.5 py-0.5 rounded-md border border-[#E5EAF2]">
                              {service.duration}
                            </span>
                          </div>
                        </div>
                        <div className="text-right flex flex-col items-end whitespace-nowrap">
                          <span className="text-lg font-bold text-navy tracking-tight">{service.price}</span>
                          <span className={`text-xs font-semibold mt-1 inline-flex items-center gap-0.5 ${
                            isSelected ? 'text-primary' : 'text-slate-500'
                          }`}>
                            {isSelected ? 'Selected' : 'Select'}
                            <span className="material-symbols-outlined text-sm">
                              {isSelected ? 'check' : 'add'}
                            </span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* TAB: Portfolios */}
            {activeTab === 'Portfolios' && (
              <section>
                <h3 className="text-xl font-bold text-navy font-heading mb-4">
                  Shop portfolio & recent cuts
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
                  {portfolio.map((item) => (
                    <div key={item.id} className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 shadow-subtle">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent flex items-end p-4">
                        <p className="text-white text-sm font-semibold">{item.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* TAB: Reviews */}
            {activeTab === 'Reviews' && (
              <section className="space-y-4">
                <h3 className="text-xl font-bold text-navy font-heading mb-4">
                  Verified customer reviews
                </h3>
                <div className="space-y-3">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="p-5 bg-white rounded-2xl border border-[#E5EAF2] shadow-subtle">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-navy text-sm font-heading">{rev.author}</h4>
                        <span className="text-xs text-slate-400">{rev.date}</span>
                      </div>
                      <div className="flex text-amber-500 text-xs mb-2">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                        ))}
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">{rev.text}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* TAB: About */}
            {activeTab === 'About' && (
              <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5EAF2] shadow-subtle">
                <h3 className="text-xl font-bold text-navy mb-4 font-heading">
                  About The Fade Room
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-6">
                  The Fade Room Lagos is a premier grooming destination in Lekki Phase 1. Our master barbers specialize in razor-sharp fades, precision beard shaping, and traditional hot towel treatments. We operate with strict hygiene standards and sterilize all clippers between clients.
                </p>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mb-3">Amenities</h4>
                <div className="flex flex-wrap gap-2">
                  {['Free High-Speed Wi-Fi', 'Air Conditioned', 'Card & Transfer Payments', 'Complimentary Water / Beverage', 'Reserved Parking'].map(tag => (
                    <span key={tag} className="px-3.5 py-1.5 bg-[#F7F9FC] text-navy border border-[#E5EAF2] rounded-lg text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Interactive Booking Widget */}
          <div id="booking-widget" className="lg:col-span-1">
            <BookingWidget selectedService={selectedService} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default BarberProfile;