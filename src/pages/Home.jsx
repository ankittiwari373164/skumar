import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, Star, Sparkles, Users, Building2, Compass, FlaskConical, Film, Target, Gamepad2, Quote, Calendar } from 'lucide-react';
import { stats, services, courses, methodology, process, testimonials, news, clients, site, heroImage, coachPortrait } from '../data/mock';
import { Reveal, Counter, SectionEyebrow } from '../components/Reveal';

const iconMap = { Users, Building2, Sparkles, Compass, FlaskConical, Film, Target, Gamepad2 };

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-amber-50/70 via-white to-white" />
          <div className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-amber-200/40 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-orange-200/40 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow>Welcome — {site.tagline}</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 font-display text-[42px] sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-neutral-900">
                We help you <span className="italic gold-text">push yourself</span><br />beyond your limits.
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-neutral-600 text-lg leading-relaxed">
                India’s trusted Motivational Speaker, Corporate Trainer & Life Coach with 23+ years of transforming individuals, teams and organisations across the globe.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white px-6 py-3.5 text-sm font-medium hover:bg-neutral-800 transition-colors">
                  Book a Discovery Call
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href={site.socials.youtube} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/60 backdrop-blur px-5 py-3.5 text-sm font-medium hover:border-neutral-900 transition-colors">
                  <span className="h-8 w-8 rounded-full bg-amber-500 grid place-items-center text-neutral-900"><Play className="h-4 w-4 fill-current" /></span>
                  Watch Latest Talk
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {[coachPortrait, '/images/gallery/gallery-6.jpg', '/images/gallery/gallery-7.jpg', '/images/gallery/gallery-3.jpg'].map((s, i) => (
                    <img key={i} src={s} alt="" className="h-9 w-9 rounded-full border-2 border-white object-cover" />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1 text-amber-500">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                  <div className="text-neutral-600">Loved by 150,000+ learners worldwide</div>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 relative">
            <Reveal delay={0.2} y={30}>
              <div className="relative rounded-[28px] overflow-hidden shadow-2xl shadow-amber-900/10 border border-white/60">
                <img src={heroImage} alt="Coach Sanjeev on stage" className="w-full h-[520px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900/40 via-transparent to-transparent" />
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="absolute left-5 bottom-5 right-5 rounded-2xl bg-white/95 backdrop-blur p-4 flex items-center gap-3 shadow-xl">
                  <div className="h-11 w-11 rounded-full bg-amber-500 grid place-items-center"><Award className="h-5 w-5 text-neutral-900" /></div>
                  <div>
                    <div className="font-display text-base leading-tight">Bapu Shiksha Samman 2023</div>
                    <div className="text-xs text-neutral-500">Honored by Ex-DGP (Bihar) Mr. Abhyanand Sir</div>
                  </div>
                </motion.div>
              </div>
            </Reveal>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="hidden lg:block absolute -left-6 top-10 rounded-2xl bg-white shadow-lg border border-neutral-100 p-4 w-52">
              <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2"><Sparkles className="h-4 w-4 text-amber-500" /> Featured</div>
              <div className="font-display text-sm leading-snug">1200+ live trainings delivered across 12 countries</div>
            </motion.div>
          </div>
        </div>

        {/* Marquee logos */}
        <div className="border-y border-neutral-200/70 bg-white/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 overflow-hidden">
            <div className="flex gap-14 marquee-track whitespace-nowrap items-center">
              {[...clients, ...clients].map((c, i) => (
                <div key={i} className="font-display text-xl text-neutral-400 hover:text-neutral-800 transition-colors">{c}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="text-center">
                  <div className="font-display text-4xl sm:text-5xl text-neutral-900"><Counter end={s.value} suffix={s.suffix} /></div>
                  <div className="mt-2 text-xs uppercase tracking-widest text-neutral-500">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-pad relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5 relative">
            <Reveal>
              <div className="relative rounded-[28px] overflow-hidden">
                <img src={coachPortrait} alt="Sanjeev Kumar" className="w-full h-[540px] object-cover" />
              </div>
            </Reveal>
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-neutral-900 text-white rounded-2xl px-6 py-5 shadow-xl">
              <div className="font-display text-4xl text-amber-400"><Counter end={23} suffix="+" /></div>
              <div className="text-xs uppercase tracking-widest text-neutral-400 mt-1">Years of Impact</div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Reveal><SectionEyebrow>About Coach Sanjeev</SectionEyebrow></Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.08] text-neutral-900">
                The road to success and the road to failure are almost <em className="gold-text">exactly the same</em>.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 text-neutral-600 text-lg leading-relaxed">
                Mr. Sanjeev Kumar is a Motivational Speaker, Corporate Trainer & Life Coach — one of the youngest sacred speakers in India. Two decades of experience in handling manpower and unlocking their true potential.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 grid sm:grid-cols-2 gap-5">
                {[{ t: 'Our Vision', d: 'Inspire people to never give up so someone can say “Because of you”.' }, { t: 'Our Mission', d: 'Inspire millions of lives and build skilled manpower for a better India.' }].map(v => (
                  <div key={v.t} className="rounded-2xl bg-white border border-neutral-100 p-5 lift">
                    <div className="font-display text-lg">{v.t}</div>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{v.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 link-underline">
                Read the full story <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad bg-gradient-to-b from-white to-amber-50/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <Reveal><SectionEyebrow>What We Do</SectionEyebrow></Reveal>
              <Reveal delay={0.1}><h2 className="mt-3 font-display text-4xl sm:text-5xl text-neutral-900 max-w-xl">Three ways we help you grow.</h2></Reveal>
            </div>
            <Reveal delay={0.2}><Link to="/services" className="self-start inline-flex items-center gap-2 text-sm font-semibold link-underline">Explore all services <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const Icon = iconMap[s.icon] || Sparkles;
              return (
                <Reveal key={s.id} delay={i * 0.08}>
                  <div className="h-full rounded-3xl bg-white p-7 border border-neutral-100 lift group">
                    <div className="h-12 w-12 rounded-2xl bg-amber-100 text-amber-700 grid place-items-center group-hover:bg-amber-500 group-hover:text-neutral-900 transition-colors"><Icon className="h-6 w-6" /></div>
                    <div className="mt-6 font-display text-2xl text-neutral-900">{s.title}</div>
                    <p className="mt-3 text-neutral-600 text-sm leading-relaxed">{s.description}</p>
                    <ul className="mt-5 space-y-2">
                      {s.features.map(f => <li key={f} className="text-sm text-neutral-700 flex items-start gap-2"><span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-2" /> {f}</li>)}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Reveal><SectionEyebrow>Specialized Courses</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><h2 className="mt-3 font-display text-4xl sm:text-5xl text-neutral-900">Transform your life with expert training.</h2></Reveal>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 6).map((c, i) => (
              <Reveal key={c.id} delay={i * 0.06}>
                <div className="group relative h-full rounded-3xl overflow-hidden border border-neutral-100 bg-white lift">
                  <div className={`h-1.5 w-full bg-gradient-to-r ${c.color}`} />
                  <div className="p-7">
                    <div className="text-[11px] tracking-widest uppercase text-amber-700 font-semibold">{c.tagline}</div>
                    <h3 className="mt-2 font-display text-2xl text-neutral-900">{c.title}</h3>
                    <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{c.description}</p>
                    <ul className="mt-5 grid grid-cols-1 gap-1.5">
                      {c.features.map(f => <li key={f} className="text-sm text-neutral-700 flex items-center gap-2"><span className="h-1 w-3 bg-amber-500" /> {f}</li>)}
                    </ul>
                    <a href={site.whatsapp} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 link-underline">Enroll via WhatsApp <ArrowRight className="h-4 w-4" /></a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section className="section-pad bg-neutral-900 text-white relative overflow-hidden grain">
        <div className="absolute inset-0 spotlight opacity-70" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal><div className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-amber-400 font-semibold"><span className="h-px w-8 bg-amber-500" />Our Method</div></Reveal>
            <Reveal delay={0.1}><h2 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">Six pillars of learning that make change stick.</h2></Reveal>
          </div>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* PROCESS */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Reveal><SectionEyebrow>How It Works</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><h2 className="mt-3 font-display text-4xl sm:text-5xl">A five-step journey to success.</h2></Reveal>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-8 right-8 h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {process.map((p, i) => (
                <Reveal key={p.step} delay={i * 0.08}>
                  <div className="text-center">
                    <div className="mx-auto h-20 w-20 rounded-full bg-white border-2 border-amber-500/60 grid place-items-center relative shadow-md">
                      <span className="font-display text-2xl gold-text">{p.step}</span>
                    </div>
                    <div className="mt-5 font-display text-xl">{p.title}</div>
                    <p className="mt-2 text-sm text-neutral-600">{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL FEATURED */}
      <section className="section-pad bg-amber-50/50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <Reveal><SectionEyebrow>Testimonials</SectionEyebrow></Reveal>
              <Reveal delay={0.1}><h2 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">Real stories. Real transformations.</h2></Reveal>
              <Reveal delay={0.2}><p className="mt-5 text-neutral-600 leading-relaxed">From CRPF Commandants to global banking leaders, students to school teachers — hear how three hours with Coach Sanjeev shaped decades of their lives.</p></Reveal>
              <Reveal delay={0.3}><Link to="/testimonials" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold link-underline">Read all stories <ArrowRight className="h-4 w-4" /></Link></Reveal>
            </div>
            <div className="space-y-5">
              {testimonials.slice(0, 3).map((t, i) => (
                <Reveal key={t.name} delay={i * 0.08}>
                  <div className="rounded-2xl bg-white p-6 shadow-md shadow-amber-900/[0.04] border border-white">
                    <Quote className="h-6 w-6 text-amber-500" />
                    <p className="mt-3 text-neutral-800 leading-relaxed">{t.text}</p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-neutral-900 text-amber-400 grid place-items-center font-display text-lg">{t.name.charAt(0)}</div>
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
        </div>
      </section>

      {/* NEWS/EVENTS */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <Reveal><SectionEyebrow>Latest Events</SectionEyebrow></Reveal>
              <Reveal delay={0.1}><h2 className="mt-3 font-display text-4xl sm:text-5xl text-neutral-900 max-w-xl">Moments from the road.</h2></Reveal>
            </div>
            <Reveal delay={0.2}><Link to="/blog" className="self-start inline-flex items-center gap-2 text-sm font-semibold link-underline">See all news <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.slice(0, 3).map((n, i) => (
              <Reveal key={n.id} delay={i * 0.08}>
                <article className="group rounded-3xl overflow-hidden bg-white border border-neutral-100 lift">
                  <div className="relative overflow-hidden aspect-[16/11]">
                    <img src={n.image} alt={n.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 rounded-xl bg-white/95 px-3 py-2 text-center shadow">
                      <div className="font-display text-xl leading-none text-neutral-900">{n.date.d}</div>
                      <div className="text-[10px] tracking-widest text-amber-600">{n.date.m}{n.date.y.slice(-2)}</div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-xs tracking-widest uppercase text-amber-700">{n.category}</div>
                    <h3 className="mt-2 font-display text-xl leading-snug text-neutral-900 group-hover:text-amber-700 transition-colors">{n.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed line-clamp-2">{n.excerpt}</p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-neutral-500"><Calendar className="h-3.5 w-3.5" /> {n.date.m} {n.date.d}, {n.date.y}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-neutral-900 text-white p-10 sm:p-16 grain">
            <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-amber-500/25 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-orange-500/15 blur-3xl" />
            <div className="relative grid lg:grid-cols-5 gap-10 items-center">
              <div className="lg:col-span-3">
                <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-amber-300 font-semibold"><span className="h-px w-8 bg-amber-400" />Ready to grow?</div>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">Book a free 30-minute discovery call today.</h2>
                <p className="mt-4 text-neutral-300 max-w-xl">Let’s understand your goals and see if a workshop, seminar or 1-on-1 coaching is the right next step.</p>
              </div>
              <div className="lg:col-span-2 flex flex-col gap-3">
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-neutral-900 px-6 py-4 font-semibold transition-colors">Book Free Call <ArrowRight className="h-4 w-4" /></Link>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 hover:border-white/60 px-6 py-4 font-semibold transition-colors">Chat on WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
