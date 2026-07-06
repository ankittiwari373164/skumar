import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { site } from '../data/mock';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/courses', label: 'Courses' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' }
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="h-11 w-11 rounded-xl bg-neutral-900 grid place-items-center border border-amber-500/30 shadow-inner">
            <span className="font-display text-amber-400 text-xl leading-none">S</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg text-neutral-900">Coach Sanjeev</div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-neutral-500">{site.tagline}</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `relative px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'text-amber-600' : 'text-neutral-700 hover:text-neutral-900'}`}
            >
              {({ isActive }) => (
                <span className="relative">
                  {item.label}
                  {isActive && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-amber-500" />}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${site.phoneRaw}`} className="flex items-center gap-2 text-sm font-medium text-neutral-900">
            <span className="h-9 w-9 grid place-items-center rounded-full bg-amber-50 border border-amber-200">
              <Phone className="h-4 w-4 text-amber-600" />
            </span>
            {site.phone1}
          </a>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white px-5 py-2.5 text-sm font-medium hover:bg-neutral-800 transition-colors">
            Book a Session <ChevronDown className="h-4 w-4 -rotate-90" />
          </Link>
        </div>

        <button className="lg:hidden h-11 w-11 grid place-items-center rounded-lg border border-neutral-200 bg-white/70" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-neutral-900/60 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 22 }}
              className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white p-6 flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="font-display text-xl">Menu</div>
                <button onClick={() => setOpen(false)} className="h-10 w-10 grid place-items-center rounded-lg border border-neutral-200"><X className="h-5 w-5" /></button>
              </div>
              <nav className="flex flex-col gap-1">
                {navItems.map((item, i) => (
                  <motion.div key={item.to} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                    <NavLink to={item.to} end={item.to === '/'} onClick={() => setOpen(false)}
                      className={({ isActive }) => `block px-4 py-3 rounded-lg text-base font-medium ${isActive ? 'bg-amber-50 text-amber-700' : 'text-neutral-800 hover:bg-neutral-50'}`}>{item.label}</NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto pt-6 border-t border-neutral-100 space-y-3">
                <a href={`tel:${site.phoneRaw}`} className="flex items-center gap-3 text-sm text-neutral-700"><Phone className="h-4 w-4 text-amber-600" /> {site.phone1}</a>
                <Link to="/contact" onClick={() => setOpen(false)} className="block text-center rounded-full bg-neutral-900 text-white px-5 py-3 text-sm font-medium">Book a Session</Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
