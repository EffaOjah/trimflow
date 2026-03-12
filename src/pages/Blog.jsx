import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Blog = () => {
  React.useEffect(() => {
    document.title = "Grooming Tips & Community Stories | TrimFlow Blog";
  }, []);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Grooming Tips", "Style Trends", "Community", "Business"];

  const blogPosts = [
    {
      id: 1,
      category: "Style Trends",
      title: "The Rise of Creative Hair Art in Lagos",
      excerpt: "From geometric patterns to sunset fades, Nigerian barbers are pushing the boundaries of what's possible with a pair of clippers.",
      image: "/images/Wave homme noir.jpeg",
      author: "Tunde Williams",
      date: "Mar 10, 2026",
      readTime: "5 min read",
      featured: true
    },
    {
      id: 2,
      category: "Grooming Tips",
      title: "5 Secrets to a Perfect Beard in the Nigerian Heat",
      excerpt: "Maintaining a beard in high humidity requires a specific routine. Here's how to keep your skin cool and your beard soft.",
      image: "https://images.unsplash.com/photo-1621607512214-68297480165e?q=80&w=800&auto=format&fit=crop",
      author: "Chidi Okafor",
      date: "Mar 08, 2026",
      readTime: "4 min read"
    },
    {
      id: 3,
      category: "Community",
      title: "How TrimFlow is Empowering Local Barbershops",
      excerpt: "We sat down with shop owners in Calabar and Port Harcourt to discuss how digital booking is changing their daily operations.",
      image: "/images/download (4).jpeg",
      author: "Amaka Peters",
      date: "Mar 05, 2026",
      readTime: "6 min read"
    },
    {
      id: 4,
      category: "Business",
      title: "Maximizing Your Bookings During Festive Seasons",
      excerpt: "The holidays are the busiest time for barbers. Learn how to manage your schedule and keep your clients happy.",
      image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop",
      author: "TrimFlow Team",
      date: "Mar 02, 2026",
      readTime: "7 min read"
    }
  ];

  const filteredPosts = activeCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPost = blogPosts.find(post => post.featured);

  return (
    <div className="bg-[#fafbff] min-h-screen">
      {/* Hero / Featured Post */}
      <section className="relative pt-20 pb-24 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute top-0 right-0 w-[40%] h-full bg-primary/20 blur-[120px]"
          ></motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
            className="absolute bottom-0 left-0 w-[30%] h-full bg-blue-600/10 blur-[100px]"
          ></motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="order-2 lg:order-1"
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-primary/20 text-primary rounded-full">
                Featured Post
              </span>
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
                {featuredPost.title}
              </h1>
              <p className="text-xl text-slate-400 mb-8 leading-relaxed max-w-xl">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-4 mb-10">
                <div className="size-12 rounded-full bg-slate-800 border-2 border-primary/20 overflow-hidden">
                  <img src={`https://ui-avatars.com/api/?name=${featuredPost.author}&background=0D1117&color=3B82F6&bold=true`} alt={featuredPost.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-white">{featuredPost.author}</p>
                  <p className="text-sm text-slate-500">{featuredPost.date} • {featuredPost.readTime}</p>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white font-bold px-10 py-5 rounded-2xl shadow-2xl shadow-primary/30 hover:bg-blue-700 transition-all flex items-center gap-2"
              >
                Read Article
                <span className="material-symbols-outlined">arrow_forward</span>
              </motion.button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="order-1 lg:order-2"
            >
              <div className="relative rounded-[3rem] overflow-hidden aspect-[4/3] shadow-2xl border-4 border-slate-800">
                <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories & Search */}
      <section className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {categories.map((cat, idx) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat 
                    ? "bg-primary text-white shadow-lg shadow-primary/25" 
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>
          <div className="relative w-full md:w-64">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full pl-12 pr-6 py-3 bg-slate-50 border border-slate-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-sm font-medium"
            />
          </div>
        </div>
      </section>

      {/* Blog Feed */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence>
            {filteredPosts.map((post) => (
              <motion.article 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={post.id} 
                className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-primary shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-4 uppercase tracking-widest">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 font-medium text-sm leading-relaxed mb-8 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-slate-100 overflow-hidden">
                        <img src={`https://ui-avatars.com/api/?name=${post.author}&background=F8FAFC&color=3B82F6&bold=true`} alt={post.author} />
                      </div>
                      <span className="text-xs font-bold text-slate-700">{post.author}</span>
                    </div>
                    <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Newsletter Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 relative rounded-[4rem] bg-slate-950 p-12 lg:p-24 overflow-hidden text-center text-white border border-white/5 shadow-2xl"
        >
          {/* Advanced Background Effects */}
          <div className="absolute top-0 right-0 w-[40%] h-full bg-primary/20 blur-[150px] -rotate-12 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[40%] h-full bg-indigo-500/10 blur-[150px] rotate-12 -translate-x-1/2"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05),transparent_70%)]"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">Monthly Series</span>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-black mb-8 tracking-tighter leading-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
              Stay ahead of <br className="hidden sm:block" /> the trend
            </h2>
            
            <p className="text-slate-400 text-lg lg:text-xl mb-12 font-medium leading-relaxed max-w-xl mx-auto">
              Join 10,000+ style enthusiasts. Get exclusive grooming tips and 
              community stories delivered straight to your inbox.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-3 max-xl mx-auto">
              <div className="relative flex-grow">
                <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-500">mail</span>
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="w-full pl-14 pr-8 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/10 transition-all font-bold backdrop-blur-sm"
                />
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit" 
                className="bg-primary text-white font-black px-12 py-5 rounded-2xl hover:bg-blue-600 transition-all shadow-2xl shadow-primary/40 flex items-center justify-center gap-2"
              >
                Join Now
                <span className="material-symbols-outlined">bolt</span>
              </motion.button>
            </form>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Blog;
