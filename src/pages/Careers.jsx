import React from 'react';

const Careers = () => {
  React.useEffect(() => {
    document.title = "Join the Team | Careers at TrimFlow";
  }, []);
  const benefits = [
    {
      icon: "rocket_launch",
      title: "Fast Growth",
      description: "Join a rapidly scaling startup redefining the grooming industry in Nigeria and beyond."
    },
    {
      icon: "groups",
      title: "Inclusive Culture",
      description: "Work with a diverse, passionate team that values innovation, community, and local impact."
    },
    {
      icon: "payments",
      title: "Competitive Pay",
      description: "We offer attractive compensation packages and performance-based bonuses."
    },
    {
      icon: "auto_stories",
      title: "Continuous Learning",
      description: "Access to professional development budgets and mentorship from industry leaders."
    }
  ];

  const jobs = [
    {
      title: "Senior Full Stack Engineer",
      type: "Full-time",
      location: "Remote / Lagos",
      link: "#"
    },
    {
      title: "Operations Manager",
      type: "Full-time",
      location: "Calabar",
      link: "#"
    },
    {
      title: "Brand Ambassador",
      type: "Contract",
      location: "Nationwide",
      link: "#"
    },
    {
      title: "Customer Success Lead",
      type: "Full-time",
      location: "Remote",
      link: "#"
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
            Join the Revolution
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-8">
            Shape the future of <span className="text-primary">grooming</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            At TrimFlow, we're building more than just an app. We're building a community of 
            talented individuals dedicated to empowering barbers and delighting clients across Africa.
          </p>
        </div>
      </section>

      {/* Culture/Benefits Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Why join TrimFlow?</h2>
          <p className="text-slate-600 font-medium max-w-2xl mx-auto">
            We believe in empowering our team as much as we empower our users.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <div className="size-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined font-bold">{benefit.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Open Positions</h2>
            <p className="text-slate-600 font-medium">
              We're always looking for brilliant and motivated people to join our team.
            </p>
          </div>

          <div className="space-y-4">
            {jobs.map((job, i) => (
              <a 
                key={i} 
                href={job.link}
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl border border-slate-100 hover:border-primary hover:bg-slate-50 transition-all"
              >
                <div className="mb-4 sm:mb-0">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{job.title}</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-sm font-bold text-slate-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">work</span>
                      {job.type}
                    </span>
                    <span className="text-sm font-bold text-slate-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      {job.location}
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-primary font-bold gap-2">
                  Apply Now
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-16 text-center p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Don't see a perfect fit?</h3>
            <p className="text-slate-600 font-medium mb-8">
              We're always open to meeting extraordinary talent. Send your CV and a 
              short intro to <span className="text-primary font-bold">careers@trimflow.com</span>
            </p>
            <a 
              href="mailto:careers@trimflow.com"
              className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-8 py-4 rounded-xl hover:bg-slate-800 transition-all"
            >
              Get in touch
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
