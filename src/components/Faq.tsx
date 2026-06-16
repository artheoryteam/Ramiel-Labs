import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>('faq1'); // Default open first FAQ

  const toggleFaq = (id: string) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <section id="faqs" className="relative py-28 bg-neutral-950 dark:bg-brand-950 light:bg-white text-white dark:text-white light:text-brand-950">
      
      {/* Absolute spotlight glow element */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[50%] right-[10%] w-[30rem] h-[30rem] bg-brand-500/5 rounded-full blur-[110px] glow-bg"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-300 dark:text-brand-300 light:text-brand-600 font-bold block mb-3">
            CLEARING UNCERTAINTIES
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white dark:text-white light:text-brand-950 tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed max-w-xl mx-auto text-xs sm:text-sm">
            Everything you need to know about our implementations, automated pipelines, setup durations, and operating frameworks.
          </p>
        </div>

        {/* Mapped Accordions list */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white/[0.02] dark:bg-white/[0.02] light:bg-neutral-50/70 border-brand-500/30'
                    : 'bg-white/[0.01] dark:bg-white/[0.01] light:bg-neutral-50/30 border-white/5 dark:border-white/5 light:border-black/5 hover:border-white/10 dark:hover:border-white/10 light:hover:border-neutral-200'
                }`}
              >
                
                {/* Header click bar */}
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-display font-extrabold text-[14px] sm:text-[16px] text-white dark:text-white light:text-brand-950 hover:text-brand-300 dark:hover:text-brand-300 light:hover:text-brand-800 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4.5 h-4.5 text-neutral-500 shrink-0" />
                    <span>{item.question}</span>
                  </span>
                  
                  {isOpen ? (
                    <ChevronUp className="w-4.5 h-4.5 text-brand-300 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4.5 h-4.5 text-neutral-500 shrink-0" />
                  )}
                </button>

                {/* Body answer section */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 font-sans text-xs sm:text-[13px] text-neutral-400 dark:text-neutral-400 light:text-brand-800 leading-relaxed font-light border-t border-white/5 dark:border-white/5 light:border-neutral-100/50 animate-fade-in">
                    <p>{item.answer}</p>
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Still have questions? Help line */}
        <div className="mt-14 text-center">
          <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-700">
            Have a different or specific technical question?{' '}
            <a
              href="#booking-engine"
              className="text-[#fbbf24] hover:underline font-bold font-display uppercase tracking-wider text-[11px] ml-1"
            >
              Ask on your Strategy Call &rarr;
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
