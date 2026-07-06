import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Users, Building2, Compass, FlaskConical, Film, Target, Gamepad2, ArrowRight, Check } from 'lucide-react';
import { services, methodology, site } from '../data/mock';
import { Reveal, SectionEyebrow } from '../components/Reveal';

const iconMap = { Users, Building2, Sparkles, Compass, FlaskConical, Film, Target, Gamepad2 };

export default function Services() {
  return (
    <div>
      <section className="section-pad bg-gradient-to-b from-amber-50/60 to-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal><SectionEyebrow>Our Services</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><h1 className="mt-4 font-display text-5xl sm:text-6xl leading-tight">Programs designed for lasting <em className="gold-text">change</em>.</h1></Reveal>
          <Reveal delay={0.2}><p className="mt-5 text-neutral-600 text-lg">Whether you’re an individual chasing a dream or an organisation aiming to unlock team potential — we have a program built for you.</p></Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] || Sparkles;
            return (
              <Reveal key={s.id} delay={0.05}>
                <div className={`grid lg:grid-cols-12 gap-10 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div className="lg:col-span-6">
                    <div className="relative rounded-[28px] overflow-hidden aspect-[5/4] bg-gradient-to-br from-amber-100 to-orange-100">
                      <div className="absolute inset-0 grid place-items-center">
                        <div className="h-40 w-40 rounded-full bg-white/90 backdrop-blur grid place-items-center shadow-lg">
                          <Icon className="h-16 w-16 text-amber-600" />
                        </div>
                      </div>
                      <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 backdrop-blur p-4 flex items-center gap-3 shadow-md">
                        <div className="h-2 w-2 rounded-full bg-emerald-500" />
                        <div className="text-xs">Currently accepting new cohorts</div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-6">
                    <div className="text-xs tracking-widest uppercase text-amber-700 font-semibold">Service {String(i + 1).padStart(2, '0')}</div>
                    <h2 className="mt-3 font-display text-4xl leading-tight">{s.title}</h2>
                    <p className="mt-4 text-neutral-600 leading-relaxed">{s.description}</p>
                    <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                      {s.features.map(f => <li key={f} className="flex items-start gap-2 text-sm text-neutral-800"><Check className="h-4 w-4 text-amber-600 mt-0.5" /> {f}</li>)}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white px-5 py-3 text-sm font-medium hover:bg-neutral-800">Enquire Now <ArrowRight className="h-4 w-4" /></Link>
                      <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-3 text-sm font-medium hover:border-neutral-900">Chat on WhatsApp</a>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section-pad bg-neutral-900 text-white grain relative overflow-hidden">
        <div className="absolute inset-0 spotlight opacity-70" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Reveal><div className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-amber-400 font-semibold"><span className="h-px w-8 bg-amber-500" />Our Method</div></Reveal>
            <Reveal delay={0.1}><h2 className="mt-3 font-display text-4xl sm:text-5xl">Six pillars that make change stick.</h2></Reveal>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodology.map((m, i) => {
              const Icon = iconMap[m.icon] || Sparkles;
              return (
                <Reveal key={m.title} delay={i * 0.06}>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:bg-white/[0.06] hover:border-amber-500/40 transition-colors h-full">
                    <div className="h-11 w-11 rounded-xl bg-amber-500/15 text-amber-400 grid place-items-center"><Icon className="h-5 w-5" /></div>
                    <div className="mt-5 font-display text-xl">{m.title}</div>
                    <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{m.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
