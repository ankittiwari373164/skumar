import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { courses, site } from '../data/mock';
import { Reveal, SectionEyebrow } from '../components/Reveal';

const tabs = ['All', 'Students', 'Individuals', 'Corporate'];

function filterCourses(tab) {
  if (tab === 'All') return courses;
  if (tab === 'Students') return courses.filter(c => ['students', 'interview'].includes(c.id));
  if (tab === 'Individuals') return courses.filter(c => ['personality', 'stress', 'interview'].includes(c.id));
  if (tab === 'Corporate') return courses.filter(c => ['soft-skills', 'corporate'].includes(c.id));
  return courses;
}

export default function Courses() {
  const [tab, setTab] = useState('All');
  const items = filterCourses(tab);
  return (
    <div>
      <section className="section-pad bg-gradient-to-b from-amber-50/60 to-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal><SectionEyebrow>Specialized Courses</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><h1 className="mt-4 font-display text-5xl sm:text-6xl leading-tight">Transform your life with expert training in <em className="gold-text">key areas</em>.</h1></Reveal>
          <Reveal delay={0.2}><p className="mt-5 text-neutral-600 text-lg">Six flagship programs — each designed to move you from where you are to where you want to be.</p></Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 inline-flex rounded-full bg-white border border-neutral-200 p-1.5 shadow-sm">
              {tabs.map(t => (
                <button key={t} onClick={() => setTab(t)} className={`px-5 py-2 text-sm font-medium rounded-full transition-colors ${tab === t ? 'bg-neutral-900 text-white' : 'text-neutral-700 hover:text-neutral-900'}`}>{t}</button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.06}>
                <div className="group relative h-full rounded-3xl overflow-hidden border border-neutral-100 bg-white lift flex flex-col">
                  <div className={`h-1.5 w-full bg-gradient-to-r ${c.color}`} />
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="text-[11px] tracking-widest uppercase text-amber-700 font-semibold">{c.tagline}</div>
                    <h3 className="mt-2 font-display text-2xl text-neutral-900">{c.title}</h3>
                    <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{c.description}</p>
                    <ul className="mt-5 space-y-2">
                      {c.features.map(f => <li key={f} className="text-sm text-neutral-800 flex items-start gap-2"><Check className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" /> {f}</li>)}
                    </ul>
                    <div className="mt-auto pt-6 flex flex-wrap gap-2">
                      <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white px-4 py-2.5 text-sm font-medium hover:bg-neutral-800">Enroll via WhatsApp <ArrowRight className="h-4 w-4" /></a>
                      <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2.5 text-sm font-medium hover:border-neutral-900">Enquire</Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-amber-50/50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {[{ n: '1000+', l: 'Students Trained Annually' }, { n: '250+', l: 'Corporate Partners' }, { n: '96%', l: 'Would Recommend' }].map((s, i) => (
              <Reveal key={s.l} delay={i * 0.08}>
                <div className="rounded-3xl bg-white p-8 border border-white shadow-sm text-center">
                  <div className="font-display text-5xl text-neutral-900">{s.n}</div>
                  <div className="mt-3 text-sm text-neutral-500 uppercase tracking-widest">{s.l}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
