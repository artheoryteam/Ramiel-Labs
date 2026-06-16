import React from 'react';
import { TESTIMONIALS } from '../data';
import { Star, Quote, ChevronRight, Sparkles } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 bg-neutral-900/40 dark:bg-brand-900/20 light:bg-brand-50/10 border-t border-white/5 dark:border-white/5 light:border-neutral-100">
      
      {/* Decorative radial lighting behind testimonials */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-[20%] left-[10%] w-[25rem] h-[25rem] bg-brand-500/5 rounded-full blur-[90px] glow-bg"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs uppercase tracking-widest text-[#f59e0b] font-bold block mb-3">
            VERIFIED SHOP VELOCITIES
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white dark:text-white light:text-brand-950 tracking-tight mb-4">
            Hear From Our Active Store Partners
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed max-w-2xl mx-auto">
            These are ordinary creators, engineers, and busy parents using the proprietary Ramiel Labs design generators, mockups sync, and fulfillment templates daily.
          </p>
        </div>

        {/* Testimonials Layout Carousel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="relative p-8 rounded-3xl bg-white/[0.01] dark:bg-white/[0.01] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 hover:border-brand-500/25 dark:hover:border-brand-500/25 light:hover:border-brand-400 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl"
            >
              {/* Highlight background elements */}
              <Quote className="w-12 h-12 text-brand-500/10 dark:text-brand-500/10 light:text-brand-100 absolute top-6 right-6 pointer-events-none" />

              <div>
                {/* Visual Stars */}
                <div className="flex items-center gap-1 mb-6 text-[#fbbf24]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current shrink-0" />
                  ))}
                  <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-400 light:text-brand-600 font-bold ml-1">
                    5.0 RATING
                  </span>
                </div>

                {/* Quote Content */}
                <p className="font-sans text-xs sm:text-[13px] text-neutral-300 dark:text-neutral-300 light:text-brand-800 leading-relaxed italic mb-8 font-light">
                  "{item.quote}"
                </p>
              </div>

              {/* Card Footer detail info block */}
              <div className="pt-5 border-t border-white/5 dark:border-white/5 light:border-neutral-150 flex items-center gap-3.5">
                {item.avatarUrl ? (
                  <img
                    src={item.avatarUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-white/10 dark:border-white/10 light:border-black/10 shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-brand-500/20 text-neutral-300 font-display font-extrabold flex items-center justify-center shrink-0">
                    {item.name[0]}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-extrabold text-[13px] sm:text-[14px] text-white dark:text-white light:text-brand-950 truncate">
                    {item.name}
                  </h4>
                  <p className="font-sans text-[10px] text-neutral-400 dark:text-neutral-400 light:text-brand-600 truncate">
                    {item.role}
                  </p>
                </div>

                {/* Dynamic Store badge inside quote */}
                <div className="flex flex-col items-end text-right shrink-0">
                  <span className="font-mono text-[11px] font-bold text-[#34d399] dark:text-[#34d399] light:text-emerald-700 leading-none">
                    {item.revenue}
                  </span>
                  <span className="font-sans text-[9px] text-neutral-500 dark:text-neutral-500 light:text-brand-500 tracking-wider font-light mt-0.5">
                    {item.timePeriod}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Trust metrics showcase summary */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-brand-900/40 via-brand-950/40 to-transparent dark:from-brand-900/40 dark:via-brand-950/40 light:from-brand-50 light:to-brand-100/30 border border-white/5 dark:border-white/5 light:border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left items-center">
            
            <div className="md:col-span-2 space-y-2">
              <div className="flex items-center gap-1.5 justify-center md:justify-start text-[#f59e0b]">
                <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span className="font-mono text-[9px] font-black tracking-widest uppercase">
                  ENTERPRISE TRANSFORMATION STANDARD
                </span>
              </div>
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-white dark:text-white light:text-brand-950">
                A Decade of Rigorous Ecommerce Refinement.
              </h3>
              <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-700 font-light">
                We tested hundreds of niche parameters before implementing bulk-publishing and realistic rendering. You are acquiring proven systems.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-neutral-400 block mb-1">
                Etsy Design Velocity
              </span>
              <span className="font-display font-black text-2xl text-white dark:text-white light:text-brand-950">
                19,200+
              </span>
              <span className="font-sans text-[9px] text-neutral-500 block mt-1">
                Vectors Generated per Day
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-neutral-400 block mb-1">
                Avg Setup Duration
              </span>
              <span className="font-display font-black text-2xl text-white dark:text-white light:text-brand-950">
                5-7 days
              </span>
              <span className="font-sans text-[9px] text-neutral-500 block mt-1">
                Complete Handoff Frame
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
