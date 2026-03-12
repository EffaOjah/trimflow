import React from 'react';
import { Link } from 'react-router-dom';

const BarberFooter = () => {
  const socialLinks = [
    { name: 'Facebook', href: 'https://facebook.com/trimflow', icon: (
      <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
    ) },
    { name: 'Instagram', href: 'https://instagram.com/trimflow', icon: (
      <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
    ) },
    { name: 'X', href: 'https://twitter.com/trimflow', icon: (
      <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    ) },
    { name: 'LinkedIn', href: 'https://linkedin.com/company/trimflow', icon: (
      <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.205 24 24 23.227 24 22.271V1.729C24 .774 23.205 0 22.225 0z"/></svg>
    ) }
  ];

  return (
    <footer className="bg-slate-900 text-white py-16 px-6 md:px-20 lg:px-40 border-t border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
        <div className="max-w-sm">
          <Link to="/business" className="flex items-center gap-2 text-primary mb-6 group">
            <span className="material-symbols-outlined text-3xl font-bold transform group-hover:rotate-12 transition-transform">content_cut</span>
            <span className="text-xl font-bold tracking-tighter text-white">TrimFlow <span className="text-[10px] uppercase tracking-widest bg-slate-800 px-2 py-0.5 rounded-full ml-1">Pro</span></span>
          </Link>
          <p className="text-slate-400 font-medium leading-relaxed mb-8">
            The all-in-one platform for Nigerian barbers to manage bookings, showcase talent, and scale effortlessly.
          </p>
          <div className="flex gap-4">
             {socialLinks.map((social) => (
               <a 
                key={social.name} 
                href={social.href} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label={social.name}
                className="size-11 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all hover:-translate-y-1"
               >
                 {social.icon}
               </a>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white mb-6">Platform</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-500">
              <li><a href="/business/features" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="/business#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="/business#showcase" className="hover:text-primary transition-colors">Showcase</a></li>
              <li><a href="/business#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white mb-6">Support</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white mb-6">Company</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-500">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Marketplace</Link></li>
              <li><Link to="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
        <p>© 2024 TrimFlow Pro. Proudly made in Nigeria.</p>
        <div className="flex items-center gap-6">
           <span>Lagos · Abuja · Remote</span>
           <div className="flex items-center gap-1.5">
             <span className="material-symbols-outlined text-sm">public</span>
             <span>English (NG)</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default BarberFooter;
