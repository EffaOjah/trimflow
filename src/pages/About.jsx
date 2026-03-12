import React from 'react';

const About = () => {
  React.useEffect(() => {
    document.title = "About TrimFlow - Redefining Grooming in Nigeria";
  }, []);
  return (
    <div className="bg-[#fafbff]">
      {/* Hero Section */}
      <section className="relative px-6 py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[140px]"></div>
          <div className="absolute top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-200/40 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-primary/10 text-primary rounded-full">
            Our Mission
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-8 leading-[1.1]">
            Redefining Grooming <br /> <span className="text-primary">In Nigeria</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            TrimFlow is on a mission to build the digital infrastructure for the African grooming industry, 
            connecting talented barbers with style-conscious clients through transparency and convenience.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-100 border-8 border-white -rotate-3">
              <img 
                src="/images/barber-black-1.png" 
                alt="Barber at work" 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary p-8 rounded-2xl shadow-2xl text-white">
              <p className="text-4xl font-bold mb-1">2026</p>
              <p className="text-xs font-bold uppercase tracking-widest">Founded in Calabar</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">Our Story</h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                TrimFlow started in a local barbershop in Calabar, where we realized that finding a 
                consistent, high-quality barber and booking a slot was far more difficult than it should be.
              </p>
              <p>
                We saw talented professionals struggle to manage their schedules and grow their businesses, 
                while clients spent hours waiting in shops without knowing if they'd get the cut they envisioned.
              </p>
              <p>
                Today, TrimFlow is more than just a booking app. It's a community where Nigerian barbers 
                can showcase their craft, build professional portfolios, and manage their business 
                with world-class tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Our Core Values</h2>
            <p className="text-slate-500 font-medium">The principles that guide every decision we make.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: "verified", 
                title: "Quality Over Everything", 
                desc: "We vet every shop and highlight the best talent to ensure you always get a premium experience." 
              },
              { 
                icon: "diversity_3", 
                title: "Community First", 
                desc: "We're building a network that supports local businesses and fosters professional growth." 
              },
              { 
                icon: "bolt", 
                title: "Radical Innovation", 
                desc: "We use technology to solve real-world problems for the modern African entrepreneur." 
              },
            ].map((value, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
                <div className="size-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-3xl font-bold">{value.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[50%] h-full bg-white rounded-full blur-[120px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: "Partner Shops", value: "150+" },
              { label: "Monthly Bookings", value: "5,000+" },
              { label: "Active Users", value: "20k+" },
              { label: "Cities covered", value: "5+" },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-5xl lg:text-6xl font-black mb-4 tracking-tight">{stat.value}</p>
                <p className="text-sm font-bold uppercase tracking-[0.3em] opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Meet the Team</h2>
            <p className="text-slate-500 font-medium">The passionate individuals behind TrimFlow.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { name: "Effa Ojah", role: "CEO & Founder", image: "/images/my_dp.jpeg" },
              // { name: "Amaka Okafor", role: "Operations Lead", image: "/images/avatar-black-2.png" },
              // { name: "Tunde Ednut", role: "Growth Manager", image: "/images/avatar-black-3.png" },
              // { name: "Bose Adenike", role: "Product Designer", image: "/images/avatar-black-4.png" },
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 bg-slate-100 shadow-sm border border-slate-100 group-hover:shadow-2xl transition-all duration-500">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h4>
                <p className="text-sm font-bold text-primary uppercase tracking-widest">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#fafbff]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">Ready to join the revolution?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-primary text-white font-bold px-10 py-5 rounded-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-primary/30 active:scale-95">
              Explore Barbers
            </button>
            <button className="bg-white text-slate-900 border border-slate-200 font-bold px-10 py-5 rounded-2xl hover:bg-slate-50 transition-all shadow-sm">
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
