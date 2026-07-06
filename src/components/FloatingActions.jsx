import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Phone, MessageCircle } from 'lucide-react';
import { site } from '../data/mock';

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed z-40 right-5 bottom-5 flex flex-col items-end gap-3">
      <a href={site.whatsapp} target="_blank" rel="noreferrer" className="group flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white pl-3 pr-4 py-3 shadow-lg shadow-emerald-500/30 transition-colors">
        <MessageCircle className="h-5 w-5" />
        <span className="text-sm font-medium hidden sm:inline">WhatsApp</span>
      </a>
      <a href={`tel:${site.phoneRaw}`} className="group flex items-center gap-2 rounded-full bg-white border border-neutral-200 hover:border-amber-500 hover:text-amber-600 text-neutral-900 pl-3 pr-4 py-3 shadow-md transition-colors">
        <Phone className="h-5 w-5" />
        <span className="text-sm font-medium hidden sm:inline">Call</span>
      </a>
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="grid place-items-center h-11 w-11 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 shadow-md">
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
