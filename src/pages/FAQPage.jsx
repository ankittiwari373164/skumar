import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { faqs } from '../data/mock';
import { Reveal, SectionEyebrow } from '../components/Reveal';

export default function FAQPage() {
  return (
    <div>
      <section className="section-pad bg-gradient-to-b from-amber-50/60 to-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal><SectionEyebrow>Frequently Asked</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><h1 className="mt-4 font-display text-5xl sm:text-6xl leading-tight">Answers to <em className="gold-text">common</em> questions.</h1></Reveal>
        </div>
      </section>
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Reveal>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="rounded-2xl border border-neutral-200 bg-white px-6">
                  <AccordionTrigger className="text-left font-display text-lg py-5 hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-neutral-600 leading-relaxed pb-5">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
