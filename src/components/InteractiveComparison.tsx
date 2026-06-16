import React, { useState } from 'react';
import { MANUAL_VS_AUTOMATED_METRICS } from '../data';
import { AlertCircle, CheckCircle2, ChevronRight, HelpCircle, Activity, Sparkles, MoveRight } from 'lucide-react';

export default function InteractiveComparison() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const steps = [
    {
      title: 'Niche Research',
      subtitle: 'Finding what sells',
      manualDesc: 'Spending hours browsing through search pages, copy-pasting numbers into Excel, and guessing if a product is actually trending or just seasonal clutter.',
      autoDesc: 'Our tools use algorithmic API trackers to scan Etsy volume, flag low-competition and high-scoring tags, and present clean margin sheets for instant approval.',
    },
    {
      title: 'Graphic Work',
      subtitle: 'Designing premium products',
      manualDesc: 'Learning complex graphic software, spending hours editing clipping paths, risking licensing issues, and risking screen fatigue to make simple layout variations.',
      autoDesc: 'Custom AI direction pipelines synthesize stunning original vectors and artwork in premium, print-ready high resolution. Upscale to 300+ DPI in one click.',
    },
    {
      title: 'Mockup Renderings',
      subtitle: 'Creating visual demand',
      manualDesc: 'Purchasing expensive mockup files, loading heavy layers inside Photoshop, manually warping artwork, and repeating for every single color and size variant.',
      autoDesc: 'Automated 1-click lifestyle projection fits artwork onto clean fabrics, organic textures, and premium backdrops. Instantly generates 10+ perfect listing photos.',
    },
    {
      title: 'Keywords & SEO',
      subtitle: 'Standing out in search',
      manualDesc: 'Manually scraping competitor metadata, writing redundant generic listings, guessing tags, and failing to rank due to poor structured markup configurations.',
      autoDesc: 'AI semantic pipelines extract trending metadata, formulate keyword-dense meta tags, structure optimized Etsy titles, and compose captivating converting summaries.',
    },
    {
      title: 'Store Sync',
      subtitle: 'Catalog publishing',
      manualDesc: 'Manually writing title, selecting tag categories, loading image grids, copying description text, and clicking upload for 50+ items individually (takes days).',
      autoDesc: 'One-click automated shop interface parses listings, hooks order paths directly to manufacturing pods, and delivers a synchronized shop live inside minutes.',
    },
  ];

  return (
    <section id="comparison" className="relative py-24 bg-neutral-950 dark:bg-brand-950 light:bg-white text-white dark:text-white light:text-brand-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-300 dark:text-brand-300 light:text-brand-600 font-bold block mb-3">
            THE REALITY SHIFT
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white dark:text-white light:text-brand-950 tracking-tight mb-4">
            Most Etsy Sellers Fail on Tedious Mechanics.{' '}
            <span className="bg-gradient-to-r from-brand-300 via-neutral-100 to-brand-400 dark:from-brand-300 dark:via-neutral-100 dark:to-brand-400 light:from-brand-600 light:to-brand-800 bg-clip-text text-transparent">
              We Automation-Engineer Them.
            </span>
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed max-w-2xl mx-auto">
            You do not need to master 17 technical disciplines. Inspect how we convert arduous manual ecommerce overhead into seamless automated leverage.
          </p>
        </div>

        {/* Dynamic Selector layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Column 1: Vertical Selector Tabs (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3.5">
            {steps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                className={`w-full text-left p-6 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
                  selectedIndex === idx
                    ? 'bg-gradient-to-r from-brand-900/80 to-brand-800/80 dark:from-brand-900/80 dark:to-brand-800/80 light:from-brand-50 light:to-brand-100 border-brand-500/40 text-white dark:text-white light:text-brand-950 shadow-md ring-1 ring-brand-500/20'
                    : 'bg-white/[0.01] dark:bg-white/[0.01] light:bg-neutral-50/50 border-white/5 dark:border-white/5 light:border-black/5 hover:bg-white/[0.03] dark:hover:bg-white/[0.03] light:hover:bg-neutral-100'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <span className={`font-mono text-sm font-bold w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                    selectedIndex === idx 
                      ? 'bg-brand-500 text-white' 
                      : 'bg-white/5 dark:bg-white/5 light:bg-brand-100 text-neutral-400 dark:text-neutral-400 light:text-brand-700'
                  }`}>
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold text-[15px] sm:text-[16px]">
                      {step.title}
                    </h3>
                    <p className={`text-xs ${selectedIndex === idx ? 'text-brand-200 dark:text-brand-200 light:text-brand-700' : 'text-neutral-500 dark:text-neutral-500 light:text-brand-600'}`}>
                      {step.subtitle}
                    </p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${selectedIndex === idx ? 'translate-x-1 text-brand-300' : 'text-neutral-600'}`} />
              </button>
            ))}
          </div>

          {/* Column 2: The Side-by-side Comparison Card (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 rounded-3xl p-8 sm:p-10 bg-gradient-to-b from-white/[0.02] to-transparent dark:from-white/[0.02] dark:to-transparent light:from-brand-50/30 light:to-brand-100/10 border border-white/5 dark:border-white/5 light:border-black/5 flex flex-col justify-between shadow-2xl relative overflow-hidden backdrop-blur-sm">
              
              {/* Abs decorative background elements */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-44 h-44 rounded-full bg-brand-500/10 dark:bg-brand-500/10 light:bg-brand-500/5 blur-3xl"></div>

              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Activity className="w-5 h-5 text-brand-400 animate-pulse" />
                  <span className="font-mono text-[10px] tracking-widest text-brand-300 dark:text-brand-300 light:text-brand-600 uppercase font-black">
                    Interactive Segment Inspection
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white dark:text-white light:text-brand-950 mb-8 pb-3 border-b border-white/5 dark:border-white/5 light:border-neutral-100">
                  {steps[selectedIndex].title}
                </h3>

                {/* Grid comparing old manual vs auto */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Manual Column */}
                  <div className="p-5 rounded-2xl bg-red-950/10 dark:bg-red-950/10 light:bg-red-50/70 border border-red-500/10 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3.5 text-red-500 dark:text-red-400 light:text-red-700">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span className="font-mono text-xs uppercase tracking-widest font-extrabold">
                          The Manual Path
                        </span>
                      </div>
                      <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-700 text-xs sm:text-[13px] leading-relaxed">
                        {steps[selectedIndex].manualDesc}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-red-500/5 font-mono text-[11px] text-red-400 dark:text-red-400 light:text-red-700 font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <span>Outcome:</span> Photoshop Fatigue & Drift
                    </div>
                  </div>

                  {/* Automated Column */}
                  <div className="p-5 rounded-2xl bg-brand-500/10 dark:bg-brand-500/10 light:bg-brand-50/70 border border-brand-500/20 flex flex-col h-full justify-between shadow-md">
                    <div>
                      <div className="flex items-center gap-2 mb-3.5 text-brand-300 dark:text-brand-300 light:text-brand-700">
                        <Sparkles className="w-5 h-5 shrink-0 text-brand-400 dark:text-brand-400 light:text-brand-600 animate-spin" style={{ animationDuration: '4s' }} />
                        <span className="font-mono text-xs uppercase tracking-widest font-extrabold text-brand-400 dark:text-brand-300 light:text-brand-700">
                          The Automated Way
                        </span>
                      </div>
                      <p className="font-sans text-neutral-300 dark:text-neutral-300 light:text-brand-800 text-xs sm:text-[13px] leading-relaxed">
                        {steps[selectedIndex].autoDesc}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-brand-500/10 font-mono text-[11px] text-emerald-400 dark:text-emerald-400 light:text-emerald-700 font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                      <span>Outcome:</span> Elite Scalability
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Prompt */}
              <div className="mt-8 flex items-center justify-end">
                <a
                  href="#booking-engine"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-brand-300 hover:text-white dark:text-brand-300 dark:hover:text-white light:text-brand-700 light:hover:text-brand-900 uppercase tracking-widest group"
                >
                  <span>Build This Workflow Now</span>
                  <MoveRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
