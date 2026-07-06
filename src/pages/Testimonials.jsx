import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/mock';
import { Reveal, SectionEyebrow } from '../components/Reveal';

export default function Testimonials() {
  return (
    <div>
      <section className="section-pad bg-gradient-to-b from-amber-50/60 to-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal><SectionEyebrow>Testimonials</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><h1 className="mt-4 font-display text-5xl sm:text-6xl leading-tight">Real stories from <em className="gold-text">real people</em>.</h1></Reveal>
          <Reveal delay={0.2}><p className="mt-5 text-neutral-600 text-lg">From CRPF Commandants and PSU Bank leaders to school teachers and college students — these are their words.</p></Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={(i % 6) * 0.06}>
                <div className="rounded-3xl bg-white p-7 border border-neutral-100 lift h-full flex flex-col">
                  <div className="flex items-center gap-1 text-amber-500">{[...Array(t.rating)].map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}</div>
                  <Quote className="mt-4 h-7 w-7 text-amber-500" />
                  <p className="mt-3 text-neutral-800 leading-relaxed flex-1">{t.text}</p>
                  <div className="mt-6 flex items-center gap-3 pt-4 border-t border-neutral-100">
                    <div className="h-11 w-11 rounded-full bg-neutral-900 text-amber-400 grid place-items-center font-display text-lg">{t.name.charAt(0)}</div>
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-xs text-neutral-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
