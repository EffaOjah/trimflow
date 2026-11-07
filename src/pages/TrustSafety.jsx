import React from 'react';

const TrustSafety = () => {
  React.useEffect(() => {
    document.title = "Trust & Safety | Kuttly";
  }, []);
  const pillars = [
    {
      icon: "verified_user",
      title: "Barber Verification",
      description: "Every barber on Kuttly undergoes a multi-step verification process, including identity checks and shop quality assessments to ensure you're in professional hands."
    },
    {
      icon: "payments",
      title: "Secure Payments",
      description: "We partner with Africa's leading payment processors like Paystack to ensure your transactions are encrypted and secure. We never store your card details."
    },
    {
      icon: "sanitizer",
      title: "Hygiene Standards",
      description: "Health is priority. We provide guidelines for sterilization and shop cleanliness that all listed barbers are expected to follow, especially in high-traffic urban areas."
    },
    {
      icon: "reviews",
      title: "Authentic Reviews",
      description: "Only clients who have completed an appointment can leave a review. This prevents fake ratings and helps you choose the best talent based on real experiences."
    }
  ];

  return (
    <div className="bg-[#fafbff] min-h-screen">
      {/* Hero Section */}
      <section className="relative px-6 py-24 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[40%] h-full bg-primary/20 blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-[30%] h-full bg-blue-600/10 blur-[100px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-primary/20 text-primary rounded-full">
            Our Commitment
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-8">
            Trust & <span className="text-primary">Safety</span> at Kuttly
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Building the most reliable grooming marketplace in Nigeria starts with 
            protecting our community. Here's how we keep you safe.
          </p>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:border-primary/20 transition-all group">
              <div className="size-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl font-bold">{pillar.icon}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{pillar.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed font-medium">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Report Section */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden text-center text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px]"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">See something suspicious?</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 font-medium">
              We take all reports seriously. Whether it's a hygiene concern, a payment issue, 
              or a fake profile, our safety team is ready to investigate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact"
                className="bg-primary text-white font-bold px-10 py-5 rounded-2xl shadow-2xl shadow-primary/30 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
              >
                Report an Issue
                <span className="material-symbols-outlined">flag</span>
              </a>
              <a 
                href="/faq"
                className="bg-white/10 text-white font-bold px-10 py-5 rounded-2xl hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                Safety FAQ
                <span className="material-symbols-outlined">help</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrustSafety;
