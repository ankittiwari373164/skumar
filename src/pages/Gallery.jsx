import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { gallery } from '../data/mock';
import { Reveal, SectionEyebrow } from '../components/Reveal';

export default function Gallery() {
  const [active, setActive] = useState(null);
  return (
    <div>
      <section className="section-pad bg-gradient-to-b from-amber-50/60 to-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal><SectionEyebrow>Gallery</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><h1 className="mt-4 font-display text-5xl sm:text-6xl leading-tight">Moments from <em className="gold-text">the road</em>.</h1></Reveal>
          <Reveal delay={0.2}><p className="mt-5 text-neutral-600 text-lg">Snapshots from seminars, corporate trainings, awards and life on stage.</p></Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {gallery.map((src, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <button onClick={() => setActive(src)} className="block w-full break-inside-avoid overflow-hidden rounded-2xl group relative">
                  <img src={src} alt="" className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} className="fixed inset-0 z-[60] bg-neutral-950/90 backdrop-blur-sm grid place-items-center p-6">
            <motion.img initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }} src={active} className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl" alt="" />
            <button onClick={() => setActive(null)} className="absolute top-5 right-5 h-11 w-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><X className="h-5 w-5" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
