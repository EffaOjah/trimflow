import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';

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
    location: "Ikeja, Lagos",
    distance: "1.2 km away",
    price: "₦4,500",
    rating: "4.9",
    reviewsCount: 148,
    image: "/images/barber-featured-1.jpg",
    tags: ["Fades", "Beard", "Kids"]
  },
  {
    id: 2,
    name: "The Classic Groom",
    location: "Lekki Phase 1, Lagos",
    distance: "3.5 km away",
    price: "₦6,000",
    rating: "4.8",
    reviewsCount: 96,
    image: "/images/barber-featured-2.jpg",
    tags: ["Fades", "Beard", "Buzz Cut"]
  },
  {
    id: 3,
    name: "Sharp Edge Studio",
    location: "Wuse II, Abuja",
    distance: "0.8 km away",
    price: "₦5,500",
    rating: "4.7",
    reviewsCount: 112,
    image: "/images/featured-barber-3.jpg",
    tags: ["Fades", "Beard"]
  },
  {
    id: 4,
    name: "Legendary Fades",
    location: "Surulere, Lagos",
    distance: "2.1 km away",
    price: "₦3,500",
    rating: "4.9",
    reviewsCount: 204,
    image: "/images/featured-barber-4.png",
    tags: ["Fades", "Buzz Cut", "Kids"]
  },
  {
    id: 5,
    name: "Lush Locs & Braids",
    location: "Ikeja GRA, Lagos",
    distance: "2.4 km away",
    price: "₦8,000",
    rating: "5.0",
    reviewsCount: 88,
    image: "/images/team-1.png",
    tags: ["Dreadlocks", "Braids"]
  },
  {
    id: 6,
    name: "Urban Gentleman",
    location: "Victoria Island, Lagos",
    distance: "5.0 km away",
    price: "₦10,000",
    rating: "4.6",
    reviewsCount: 75,
    image: "/images/shop-1.png",
    tags: ["Fades", "Beard"]
  }
];

const Explore = () => {
  const locationState = useLocation();
  const searchParams = new URLSearchParams(locationState.search);
  const initialService = searchParams.get('service') || '';
  const initialLocation = searchParams.get('location') || '';

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchService, setSearchService] = useState(initialService);
  const [searchLocation, setSearchLocation] = useState(initialLocation);

  useEffect(() => {
    document.title = "Explore Top Barbers | Kuttly Marketplace";
  }, []);

  const filteredBarbers = useMemo(() => {
    return barbers.filter((barber) => {
      // Category filter
      if (selectedCategory !== 'All' && !barber.tags.includes(selectedCategory)) {
        return false;
      }
      // Service text filter
      if (searchService.trim()) {
        const query = searchService.toLowerCase();
        const matchesName = barber.name.toLowerCase().includes(query);
        const matchesTags = barber.tags.some(t => t.toLowerCase().includes(query));
        if (!matchesName && !matchesTags) return false;
      }
      // Location text filter
      if (searchLocation.trim()) {
        const query = searchLocation.toLowerCase();
        if (!barber.location.toLowerCase().includes(query)) return false;
      }
      return true;
    });
  }, [selectedCategory, searchService, searchLocation]);

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      {/* Explore Hero Section */}
      <header className="relative min-h-[460px] flex items-center justify-center py-20 px-6 overflow-hidden bg-navy">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/explore-hero.png" 
            className="w-full h-full object-cover object-[center_30%] opacity-40"
            alt="Barbershop environment"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/80 to-navy"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1 mb-4 text-xs font-semibold tracking-wider uppercase bg-white/10 text-white border border-white/15 rounded-full">
            Discover Top Barbers
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight font-heading">
            Find the right cut near you
          </h1>
          <p className="text-slate-300 text-base max-w-xl mx-auto mb-8">
            Filter by service, location, or style category to discover top-rated barbershops across Nigeria.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-2.5 p-2.5 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl max-w-3xl mx-auto">
            <div className="flex-[1.4] flex items-center gap-3 px-4 py-3 bg-white/90 rounded-xl transition-all focus-within:bg-white">
              <span className="material-symbols-outlined text-slate-500 text-xl">search</span>
              <input
                className="w-full border-none focus:ring-0 text-navy placeholder-slate-400 bg-transparent outline-none text-sm font-medium"
                placeholder="Service or style (e.g. Skin Fade)"
                type="text"
                value={searchService}
                onChange={(e) => setSearchService(e.target.value)}
              />
            </div>
            
            <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white/90 rounded-xl transition-all focus-within:bg-white">
              <span className="material-symbols-outlined text-slate-500 text-xl">location_on</span>
              <input
                className="w-full border-none focus:ring-0 text-navy placeholder-slate-400 bg-transparent outline-none text-sm font-medium"
                placeholder="Location (e.g. Lekki, Abuja)"
                type="text"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />
            </div>
            
            <button
              onClick={() => {}}
              className="bg-primary hover:bg-[#1048bc] text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 whitespace-nowrap text-sm"
            >
              <span>Search</span>
              <span className="material-symbols-outlined text-base">search</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Categories Section */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-navy font-heading">Categories</h2>
            {(searchService || searchLocation || selectedCategory !== 'All') && (
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchService('');
                  setSearchLocation('');
                }}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
          
          <div className="flex gap-2.5 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap border ${
                    isSelected
                      ? 'bg-primary text-white border-primary shadow-sm font-semibold'
                      : 'bg-white text-slate-600 border-[#E5EAF2] hover:border-slate-300 hover:text-navy shadow-subtle'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">{cat.icon}</span>
                  {cat.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* Results Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-primary text-xs font-semibold uppercase tracking-wider block mb-1">
                Verified Listings
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
                Top rated barbers
              </h2>
            </div>
            <p className="text-slate-500 text-sm font-medium">
              {filteredBarbers.length} {filteredBarbers.length === 1 ? 'shop' : 'shops'} found
            </p>
          </div>

          {filteredBarbers.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5EAF2] p-12 text-center max-w-lg mx-auto shadow-subtle">
              <div className="size-16 rounded-full bg-[#EFF5FF] text-primary flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-3xl">search_off</span>
              </div>
              <h3 className="text-lg font-bold text-navy mb-2 font-heading">No matching barbers found</h3>
              <p className="text-sm text-slate-600 mb-6">
                Try searching for a different service, clearing the location, or selecting another category.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchService('');
                  setSearchLocation('');
                }}
                className="bg-primary hover:bg-[#1048bc] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBarbers.map((barber) => (
                <Link
                  key={barber.id}
                  className="group flex flex-col h-full bg-white rounded-2xl border border-[#E5EAF2] hover:border-primary/40 hover:shadow-card transition-all duration-300 overflow-hidden"
                  to={`/barber/${barber.id}`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      alt={barber.name}
                      src={barber.image}
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm border border-white">
                      <span
                        className="material-symbols-outlined text-amber-500 text-sm"
                        style={{ fontVariationSettings: '"FILL" 1' }}
                      >
                        star
                      </span>
                      <span className="text-xs font-bold text-navy">{barber.rating}</span>
                      <span className="text-[11px] text-slate-400">({barber.reviewsCount})</span>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-lg text-navy mb-1 group-hover:text-primary transition-colors font-heading">
                      {barber.name}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                      <span className="material-symbols-outlined text-sm text-slate-400">location_on</span>
                      <span className="truncate">{barber.location}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-400 whitespace-nowrap">{barber.distance}</span>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {barber.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium text-slate-600 bg-[#F7F9FC] border border-[#E5EAF2] px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-3 border-t border-[#E5EAF2] flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-medium text-slate-400 block">Starting from</span>
                        <span className="text-base font-bold text-navy tracking-tight">{barber.price}</span>
                      </div>
                      <span className="text-xs font-semibold text-primary group-hover:underline flex items-center gap-0.5">
                        Book now
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Explore;