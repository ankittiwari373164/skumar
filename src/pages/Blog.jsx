import React from 'react';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { blogPosts } from '../data/mock';
import { Reveal, SectionEyebrow } from '../components/Reveal';

export default function Blog() {
  const [featured, ...rest] = blogPosts;
  return (
    <div>
      <section className="section-pad bg-gradient-to-b from-amber-50/60 to-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal><SectionEyebrow>Blog & News</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><h1 className="mt-4 font-display text-5xl sm:text-6xl leading-tight">Ideas, stories & <em className="gold-text">news</em> from the road.</h1></Reveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <article className="grid lg:grid-cols-2 gap-10 items-center rounded-3xl bg-white border border-neutral-100 overflow-hidden lift">
              <div className="aspect-[16/11] overflow-hidden">
                <img src={featured.image} alt={featured.title} className="h-full w-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 lg:p-10">
                <div className="flex items-center gap-3 text-xs text-neutral-500"><Tag className="h-3.5 w-3.5 text-amber-600" /> {featured.category} <span className="text-neutral-300">•</span> <Calendar className="h-3.5 w-3.5" /> {featured.date.m} {featured.date.d}, {featured.date.y}</div>
                <h2 className="mt-4 font-display text-3xl sm:text-4xl leading-tight">{featured.title}</h2>
                <p className="mt-4 text-neutral-600 leading-relaxed">{featured.excerpt}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold link-underline">Read the story <ArrowRight className="h-4 w-4" /></a>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((n, i) => (
              <Reveal key={n.id} delay={i * 0.06}>
                <article className="group rounded-3xl overflow-hidden bg-white border border-neutral-100 lift h-full flex flex-col">
                  <div className="relative overflow-hidden aspect-[16/11]">
                    <img src={n.image} alt={n.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 rounded-xl bg-white/95 px-3 py-2 text-center shadow">
                      <div className="font-display text-xl leading-none text-neutral-900">{n.date.d}</div>
                      <div className="text-[10px] tracking-widest text-amber-600">{n.date.m}{n.date.y.slice(-2)}</div>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs tracking-widest uppercase text-amber-700">{n.category}</div>
                    <h3 className="mt-2 font-display text-xl leading-snug text-neutral-900 group-hover:text-amber-700 transition-colors">{n.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed line-clamp-3">{n.excerpt}</p>
                    <a href="#" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold link-underline w-max">Read more <ArrowRight className="h-3.5 w-3.5" /></a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
