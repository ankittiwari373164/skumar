import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Compass, Target, ArrowRight } from 'lucide-react';
import { site, coachPortrait, aboutSecondary, stats } from '../data/mock';
import { Reveal, Counter, SectionEyebrow } from '../components/Reveal';

const milestones = [
  { year: '2001', title: 'The Journey Begins', desc: 'Started as an educator in Bihar with a mission to empower young minds.' },
  { year: '2008', title: 'First Corporate Programs', desc: 'Launched in-house training solutions for SMEs and PSU banks.' },
  { year: '2015', title: 'International Speaking', desc: 'First keynote abroad; expanded to 12+ countries over the decade.' },
  { year: '2020', title: 'Digital Coaching', desc: 'Free & premium online webinars reached over 100,000 people worldwide.' },
  { year: '2023', title: 'Bapu Shiksha Samman', desc: 'Honored by Ex-DGP (Bihar) Mr. Abhyanand Sir for education contribution.' },
  { year: '2024', title: 'New Book Launch', desc: 'Two decades of frameworks condensed into a bestselling handbook.' }
];

const values = [
  { icon: Compass, t: 'Authenticity', d: 'We teach only what we live — practical, tested, and honest.' },
  { icon: Target, t: 'Outcome-first', d: 'Every session is designed with a clear behavior change in mind.' },
  { icon: Award, t: 'Excellence', d: 'From content to delivery, we obsess over the tiniest details.' }
];

export default function About() {
  return (
    <div>
      <section className="relative section-pad bg-gradient-to-b from-amber-50/60 to-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal><SectionEyebrow>About Us</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><h1 className="mt-4 font-display text-5xl sm:text-6xl leading-[1.05] text-neutral-900">Two decades of turning <em className="gold-text">potential</em> into performance.</h1></Reveal>
            <Reveal delay={0.2}><p className="mt-6 text-neutral-600 text-lg leading-relaxed">Mr. Sanjeev Kumar is a Motivational Speaker, Corporate Trainer & Life Coach with 23+ years of experience in administration, handling manpower and boosting willingness towards professional, social and spiritual life.</p></Reveal>
            <Reveal delay={0.3}><p className="mt-4 text-neutral-600 leading-relaxed">He conjures up and encourages people to appreciate their true potential. He has taken his dynamic and effective message to the opposite side of the world — from small village halls in Bihar to corporate boardrooms in London.</p></Reveal>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <Reveal><img src={coachPortrait} className="rounded-3xl h-80 w-full object-cover shadow-md" alt="Sanjeev Kumar" /></Reveal>
            <div className="space-y-4 pt-10">
              <Reveal delay={0.15}><img src={aboutSecondary} className="rounded-3xl h-56 w-full object-cover shadow-md" alt="Training" /></Reveal>
              <Reveal delay={0.25}>
                <div className="rounded-3xl bg-neutral-900 text-white p-6">
                  <div className="font-display text-4xl text-amber-400"><Counter end={23} suffix="+" /></div>
                  <div className="mt-2 text-xs tracking-widest uppercase text-neutral-400">Years of Experience</div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-10">
          <Reveal>
            <div className="rounded-3xl bg-white border border-neutral-100 p-8 lift">
              <div className="font-display text-2xl">Our Vision</div>
              <p className="mt-3 text-neutral-600 leading-relaxed">He wants to inspire people and wants someone to look at him and say “Because of you I didn’t give up.” Coach motivates people through various trainings that increase the value of manpower so every family of India lives a happy life.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-neutral-900 text-white p-8 lift">
              <div className="font-display text-2xl">Our Mission</div>
              <p className="mt-3 text-neutral-300 leading-relaxed">To inspire millions of lives and build more skilled manpower so nobody in India has to face difficulties in getting employment or living with dignity.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-amber-50/40">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Reveal><SectionEyebrow>Milestones</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><h2 className="mt-3 font-display text-4xl sm:text-5xl">A journey shaped by service.</h2></Reveal>
          </div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-neutral-300" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.05}>
                  <div className={`relative pl-14 md:pl-0 md:grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                    <div className={`${i % 2 === 0 ? 'md:text-right md:pr-14' : 'md:pl-14'}`}>
                      <div className="font-display text-3xl gold-text">{m.year}</div>
                      <div className="font-display text-xl mt-1">{m.title}</div>
                      <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{m.desc}</p>
                    </div>
                    <div className="hidden md:block" />
                    <div className="absolute left-2.5 md:left-1/2 top-1 md:-translate-x-1/2 h-4 w-4 rounded-full bg-amber-500 border-4 border-white shadow" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Reveal><SectionEyebrow>What we stand for</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><h2 className="mt-3 font-display text-4xl sm:text-5xl">Values that guide every session.</h2></Reveal>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08}>
                <div className="rounded-3xl bg-white border border-neutral-100 p-8 lift">
                  <div className="h-12 w-12 rounded-2xl bg-amber-100 text-amber-700 grid place-items-center"><v.icon className="h-6 w-6" /></div>
                  <div className="mt-6 font-display text-2xl">{v.t}</div>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-neutral-900 text-white grain relative overflow-hidden">
        <div className="absolute inset-0 spotlight opacity-70" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="text-center">
                  <div className="font-display text-4xl sm:text-5xl text-amber-400"><Counter end={s.value} suffix={s.suffix} /></div>
                  <div className="mt-2 text-xs uppercase tracking-widest text-neutral-400">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <Reveal><h2 className="font-display text-4xl sm:text-5xl">Ready to start your journey?</h2></Reveal>
          <Reveal delay={0.1}><p className="mt-4 text-neutral-600">Book a session with Coach Sanjeev and unlock the next version of yourself.</p></Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white px-6 py-3.5 font-medium hover:bg-neutral-800">Book a Session <ArrowRight className="h-4 w-4" /></Link>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-6 py-3.5 font-medium hover:border-neutral-900">WhatsApp Us</a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
