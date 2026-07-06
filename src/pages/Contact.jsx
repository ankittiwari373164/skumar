import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, ArrowRight } from 'lucide-react';
import { site } from '../data/mock';
import { Reveal, SectionEyebrow } from '../components/Reveal';
import { toast } from 'sonner';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'Motivational & Training', message: '' });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success('Your message has been sent successfully. We\u2019ll be in touch soon.');
      setForm({ name: '', email: '', phone: '', topic: 'Motivational & Training', message: '' });
    }, 900);
  };

  return (
    <div>
      <section className="section-pad bg-gradient-to-b from-amber-50/60 to-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal><SectionEyebrow>Contact Us</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><h1 className="mt-4 font-display text-5xl sm:text-6xl leading-tight">We’re here to help. <em className="gold-text">Ask anything</em>.</h1></Reveal>
          <Reveal delay={0.2}><p className="mt-5 text-neutral-600 text-lg">Have a question, want to organise a seminar, or thinking of coaching? Reach out — we typically reply within a few hours.</p></Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            {[
              { i: MapPin, t: 'Office', d: site.address },
              { i: Phone, t: 'Phone', d: <><a href={`tel:${site.phoneRaw}`} className="block hover:text-amber-700">{site.phone1}</a><a href="tel:917004361348" className="block hover:text-amber-700">{site.phone2}</a></> },
              { i: Mail, t: 'Email', d: <a href={`mailto:${site.email}`} className="hover:text-amber-700">{site.email}</a> },
              { i: Clock, t: 'Business Hours', d: 'Monday – Saturday: 10:00 AM – 7:00 PM IST' }
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.05}>
                <div className="rounded-2xl bg-white border border-neutral-100 p-6 flex gap-4 items-start lift">
                  <div className="h-11 w-11 rounded-xl bg-amber-100 text-amber-700 grid place-items-center flex-shrink-0"><c.i className="h-5 w-5" /></div>
                  <div>
                    <div className="text-xs tracking-widest uppercase text-neutral-500">{c.t}</div>
                    <div className="mt-1 text-neutral-900">{c.d}</div>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-2xl bg-emerald-500 text-white p-6 hover:bg-emerald-600 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-11 w-11 rounded-xl bg-white/15 grid place-items-center"><MessageCircle className="h-5 w-5" /></div>
                  <div>
                    <div className="font-display text-lg">Chat on WhatsApp</div>
                    <div className="text-sm text-emerald-50">Fastest way to reach us</div>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5" />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <motion.form onSubmit={onSubmit} className="rounded-3xl bg-white border border-neutral-100 p-8 lg:p-10 shadow-sm">
                <h3 className="font-display text-2xl">Send us a message</h3>
                <p className="mt-1 text-sm text-neutral-500">All fields are required.</p>
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-neutral-500">Full Name</label>
                    <input required name="name" value={form.name} onChange={onChange} className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 focus:outline-none focus:border-amber-500" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-neutral-500">Email</label>
                    <input required type="email" name="email" value={form.email} onChange={onChange} className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 focus:outline-none focus:border-amber-500" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-neutral-500">Phone</label>
                    <input required name="phone" value={form.phone} onChange={onChange} className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 focus:outline-none focus:border-amber-500" placeholder="+91…" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-neutral-500">Topic</label>
                    <select name="topic" value={form.topic} onChange={onChange} className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 focus:outline-none focus:border-amber-500 bg-white">
                      <option>Motivational & Training</option>
                      <option>Wellness Training</option>
                      <option>Corporate Program</option>
                      <option>Personal Coaching</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-xs uppercase tracking-widest text-neutral-500">Message</label>
                  <textarea required rows={5} name="message" value={form.message} onChange={onChange} className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 focus:outline-none focus:border-amber-500" placeholder="How can we help?" />
                </div>
                <button disabled={sending} className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white px-6 py-3.5 text-sm font-medium disabled:opacity-60">
                  {sending ? 'Sending…' : (<>Send Message <Send className="h-4 w-4" /></>)}
                </button>
              </motion.form>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-neutral-100 shadow-sm">
              <iframe title="Darbhanga, Bihar" src="https://www.google.com/maps?q=Darbhanga,%20Bihar&output=embed" width="100%" height="420" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
