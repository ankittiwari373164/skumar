import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { site } from '../data/mock';
import { toast } from 'sonner';

export default function Footer() {
  const [email, setEmail] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Subscribed! Check your inbox for a welcome email.');
    setEmail('');
  };
  return (
    <footer className="relative mt-24 spotlight text-neutral-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-white/5 border border-amber-500/30 grid place-items-center"><span className="font-display text-amber-400 text-xl">S</span></div>
            <div>
              <div className="font-display text-xl">Coach Sanjeev</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-amber-300/80">{site.tagline}</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-neutral-400 leading-relaxed">Motivational Speaker, Corporate Trainer & Life Coach. Helping individuals and organisations push beyond limits since 2001.</p>
          <div className="mt-6 flex items-center gap-3">
            {[{ i: Youtube, l: site.socials.youtube }, { i: Facebook, l: site.socials.facebook }, { i: Instagram, l: site.socials.instagram }, { i: Linkedin, l: site.socials.linkedin }, { i: Twitter, l: site.socials.twitter }].map(({ i: Icon, l }, idx) => (
              <a key={idx} href={l} target="_blank" rel="noreferrer" className="h-10 w-10 grid place-items-center rounded-full border border-white/10 hover:border-amber-500/60 hover:text-amber-300 transition-colors"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <div className="font-display text-lg mb-5 text-white">Quick Links</div>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            {[['About', '/about'], ['Services', '/services'], ['Courses', '/courses'], ['Gallery', '/gallery'], ['Testimonials', '/testimonials'], ['FAQ', '/faq']].map(([label, href]) => (
              <li key={href}><Link to={href} className="hover:text-amber-300 transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-display text-lg mb-5 text-white">Contact</div>
          <ul className="space-y-4 text-sm text-neutral-400">
            <li className="flex gap-3"><MapPin className="h-4 w-4 mt-1 text-amber-400 flex-shrink-0" /> {site.address}</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 mt-1 text-amber-400 flex-shrink-0" /> <span>{site.phone1}<br />{site.phone2}</span></li>
            <li className="flex gap-3"><Mail className="h-4 w-4 mt-1 text-amber-400 flex-shrink-0" /> <a href={`mailto:${site.email}`} className="hover:text-amber-300">{site.email}</a></li>
          </ul>
        </div>
        <div>
          <div className="font-display text-lg mb-5 text-white">Weekly Wisdom</div>
          <p className="text-sm text-neutral-400">Get one powerful idea in your inbox every Monday morning. No spam.</p>
          <form onSubmit={submit} className="mt-4 flex">
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" className="flex-1 bg-white/5 border border-white/10 rounded-l-full px-4 py-2.5 text-sm placeholder:text-neutral-500 focus:outline-none focus:border-amber-500/60" />
            <button className="bg-amber-500 hover:bg-amber-400 text-neutral-900 rounded-r-full px-4 grid place-items-center transition-colors" aria-label="Subscribe"><ArrowRight className="h-4 w-4" /></button>
          </form>
          <div className="mt-6 text-xs text-neutral-500">Business hours: Mon–Sat, 10am–7pm IST</div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-neutral-500">
          <div>© {new Date().getFullYear()} SKUMAR TRAINING. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-300">Privacy Policy</a>
            <a href="#" className="hover:text-amber-300">Terms & Conditions</a>
            <a href="#" className="hover:text-amber-300">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
