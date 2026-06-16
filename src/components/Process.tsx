import React from 'react';
import { CalendarIcon, CogIcon, RocketIcon, Sparkles } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      id: 1,
      num: 'STEP 01',
      title: 'Book a Strategy Call',
      description: 'Review your business objectives, assess your experience level, and determine whether our automation framework is an alignment for both groups.',
      pills: ['15-Min Direct Zoom Call', 'Niche Assessment', 'Zero Pressure Session'],
      icon: <CalendarIcon className="w-5 h-5 text-white" />,
      color: 'from-brand-500 to-brand-600',
    },
    {
      id: 2,
      num: 'STEP 02',
      title: 'Store & Systems Calibration',
      description: 'Our development team builds your complete Etsy business store core, custom branding guides, logos, automated SEO hooks, and manufacturing pods API keys.',
      pills: ['Branding Setup', 'API Pipeline Integration', 'Lossless Vector Assets'],
      icon: <CogIcon className="w-5 h-5 text-white animate-spin" style={{ animationDuration: '8s' }} />,
      color: 'from-brand-600 to-brand-700',
    },
    {
      id: 3,
      num: 'STEP 03',
      title: 'Launch & Feed Synchronization',
      description: 'We transition keys to your dashboard. Review operational guides, generate high-resolution catalogs, and activate your automated single-click fulfillment matrix.',
      pills: ['Complete Dashboard Handover', 'Fulfillment Automation Active', '1-Click Catalog Upload'],
      icon: <RocketIcon className="w-5 h-5 text-white" />,
      color: 'from-brand-700 to-brand-850',
    },
  ];

  return (
    <section id="how-it-works" className="relative py-28 bg-neutral-900/40 dark:bg-brand-900/25 light:bg-brand-50/10 border-y border-white/5 dark:border-white/5 light:border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-300 dark:text-brand-300 light:text-brand-600 font-bold block mb-3">
            ONBOARDING PROTOCOL
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white dark:text-white light:text-brand-950 tracking-tight mb-4">
            How It Works
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed max-w-2xl mx-auto">
            Our onboarding structure is designed to be elegant, professional, and friction-free. We transition your business from vision to operational pipeline within days.
          </p>
        </div>

        {/* Process Timeline Card Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          
          {/* Connecting Line (Only visible on large screens) */}
          <div className="hidden lg:block absolute top-[28%] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-brand-500/20 via-brand-500/50 to-brand-500/20 -z-10"></div>

          {steps.map((step) => (
            <div
              key={step.id}
              className="relative p-8 rounded-3xl bg-white/[0.01] dark:bg-white/[0.01] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 flex flex-col justify-between hover:border-brand-500/25 dark:hover:border-brand-500/25 light:hover:border-brand-300 transition-all duration-300 shadow-sm hover:shadow-xl backdrop-blur-sm"
            >
              <div>
                {/* Step Num & Icon Header */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs font-bold text-brand-300 dark:text-brand-300 light:text-brand-600 tracking-widest">
                    {step.num}
                  </span>
                  
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg relative`}>
                    {step.icon}
                    {step.id === 2 && (
                      <div className="absolute -inset-1 bg-brand-500/10 rounded-xl animate-ping -z-10" style={{ animationDuration: '3s' }}></div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-white dark:text-white light:text-brand-950 mb-3.5 leading-snug">
                  {step.title}
                </h3>

                <p className="font-sans text-xs sm:text-[13px] text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed font-light mb-8">
                  {step.description}
                </p>
              </div>

              {/* Specific details metrics pills */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 dark:border-white/5 light:border-neutral-150">
                {step.pills.map((pill, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-1.5 rounded-md bg-white/5 dark:bg-white/5 light:bg-neutral-100/80 text-neutral-300 dark:text-neutral-300 light:text-brand-800"
                  >
                    {pill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>

        {/* Highlight footer */}
        <div className="mt-16 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span className="font-mono text-[10px] sm:text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-600 uppercase tracking-widest font-extrabold text-center">
            Our capacity is historically constrained by manual customization queue slots.
          </span>
        </div>

      </div>
    </section>
  );
}
