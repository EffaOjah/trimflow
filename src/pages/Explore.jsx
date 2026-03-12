import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'All', icon: 'grid_view' },
  { name: 'Fades', icon: 'content_cut' },
  { name: 'Dreadlocks', icon: 'face_6' },
  { name: 'Beard', icon: 'face_3' },
  { name: 'Buzz Cut', icon: 'styler' },
  { name: 'Kids', icon: 'child_care' },
  { name: 'Braids', icon: 'gesture' },
];

const barbers = [
  {
    id: 1,
    name: "Elite Cuts Lagos",
    location: "Ikeja, Lagos • 1.2km away",
    price: "₦4,500",
    rating: "4.9",
    image: "/images/barber-featured-1.jpg",
  },
  {
    id: 2,
    name: "The Classic Groom",
    location: "Lekki Phase 1, Lagos • 3.5km away",
    price: "₦6,000",
    rating: "4.8",
    image: "/images/barber-featured-2.jpg",
  },
  {
    id: 3,
    name: "Sharp Edge Studio",
    location: "Wuse II, Abuja • 0.8km away",
    price: "₦5,500",
    rating: "4.7",
    image: "/images/featured-barber-3.jpg",
  },
  {
    id: 4,
    name: "Legendary Fades",
    location: "Surulere, Lagos • 2.1km away",
    price: "₦3,500",
    rating: "4.9",
    image: "/images/featured-barber-4.png",
  },
  {
    id: 5,
    name: "Lush Locs & Braids",
    location: "Ikeja GRA, Lagos • 2.4km away",
    price: "₦8,000",
    rating: "5.0",
    image: "/images/team-1.png",
  },
  {
    id: 6,
    name: "Urban Gentleman",
    location: "VI, Lagos • 5.0km away",
    price: "₦10,000",
    rating: "4.6",
    image: "/images/shop-1.png",
  }
];

const Explore = () => {
  React.useEffect(() => {
    document.title = "Explore Top Barbers | TrimFlow Marketplace";
  }, []);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-[#fcfdff]">
      {/* Premium Hero Section with Provided Background Image */}
      <header className="relative min-h-[600px] flex items-center justify-center py-24 px-6 overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/explore-hero.png" 
            className="w-full h-full object-cover object-[center_20%]"
            alt="Premium Barbershop"
          />
          {/* Minimal shadow for text readability */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-bold tracking-[0.3em] uppercase bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full">
            Discover Nigeria
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
            Find the Best <br />
            <span className="text-primary-light italic font-serif">Craft</span> Near You
          </h1>
          
          <div className="flex flex-col md:flex-row gap-2 p-2 bg-white/10 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl max-w-3xl mx-auto">
            <div className="flex-[1.5] flex items-center gap-3 px-5 py-3.5 bg-white/5 rounded-xl border border-white/10 transition-all focus-within:bg-white/15">
              <span className="material-symbols-outlined text-white/50">search</span>
              <input
                className="w-full border-none focus:ring-0 text-white placeholder-white/40 bg-transparent outline-none text-base font-medium"
                placeholder="Service (e.g. Skin Fade)"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex-1 flex items-center gap-3 px-5 py-3.5 bg-white/5 rounded-xl border border-white/10 transition-all focus-within:bg-white/15">
              <span className="material-symbols-outlined text-white/50">location_on</span>
              <input
                className="w-full border-none focus:ring-0 text-white placeholder-white/40 bg-transparent outline-none text-base font-medium"
                placeholder="Lekki, Lagos"
                type="text"
              />
            </div>
            
            <button className="bg-primary hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-xl shadow-primary/30 active:scale-95 whitespace-nowrap">
              Find Barbers
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Categories Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Categories</h2>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all whitespace-nowrap border-2 ${
                  selectedCategory === cat.name
                    ? 'bg-[#1e3a8a] text-white border-[#1e3a8a] shadow-lg shadow-blue-100'
                    : 'bg-white text-slate-500 border-slate-100 hover:border-slate-300 hover:text-slate-900 shadow-sm'
                }`}
              >
                <span className="material-symbols-outlined text-lg">{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </section>

        {/* Results Section - Matching Home Page Grid and Card Style */}
        <section>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Recommended for you</span>
              <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Top Rated Barbers</h2>
            </div>
            <p className="text-slate-400 text-sm font-bold tracking-tight mb-1">124 results found</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {barbers.map((barber) => (
              <Link key={barber.id} className="group cursor-pointer" to={`/barber/${barber.id}`}>
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-6 bg-slate-100 shadow-sm border border-slate-100">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt={barber.name}
                    src={barber.image}
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xl shadow-black/5 border border-white">
                    <span className="material-symbols-outlined text-yellow-500 text-sm fill-1" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                    <span className="text-xs font-bold text-slate-900">{barber.rating}</span>
                  </div>
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-2 group-hover:text-primary transition-colors tracking-tight">
                  {barber.name}
                </h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 truncate">{barber.location}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    From <span className="text-lg text-slate-900 ml-1">{barber.price}</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary group-hover:underline">Book Now</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-20 flex justify-center">
            <button className="px-12 py-4 bg-white border border-slate-200 text-slate-900 font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
              Load More Shops
              <span className="material-symbols-outlined text-lg rotate-90">arrow_right_alt</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Explore;