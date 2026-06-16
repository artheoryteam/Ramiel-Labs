import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Cpu, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] left-[5%] w-[40rem] h-[40rem] rounded-full bg-brand-500/10 dark:bg-brand-500/10 light:bg-brand-500/5 blur-[120px] glow-bg"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[35rem] h-[35rem] rounded-full bg-brand-400/5 dark:bg-brand-400/5 light:bg-brand-400/5 blur-[100px] glow-bg"></div>
        
        {/* Abstract Grid Overlays */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] light:bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Premium Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 dark:bg-white/5 light:bg-brand-50/80 border border-white/10 dark:border-white/10 light:border-brand-100 backdrop-blur-md mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-brand-300 dark:text-brand-300 light:text-brand-600 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-neutral-200 dark:text-neutral-200 light:text-brand-800">
            NOT AN ETSY COURSE. WE BUILD THE INFRASTRUCTURE.
          </span>
        </div>

        {/* Catchy Main Headline */}
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white dark:text-white light:text-brand-950 tracking-tight leading-[1.1] max-w-5xl mx-auto mb-6">
          Start Your Etsy Business,{' '}
          <span className="bg-gradient-to-r from-brand-300 via-white to-brand-100 dark:from-brand-300 dark:via-white dark:to-brand-100 light:from-brand-700 light:to-brand-500 bg-clip-text text-transparent block md:inline">
            Powered by Automation
          </span>
        </h1>

        {/* Subtitle / Promise */}
        <p className="font-sans text-lg sm:text-xl text-neutral-400 dark:text-neutral-400 light:text-brand-700 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          We install a complete, turnkey Etsy Automation System. No design background, 
          SEO headaches, manual listing grinds, or years of learning curves required. 
          Just pure execution built on 11+ years of ecommerce experience.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#booking-engine"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4.5 rounded-2xl font-display font-bold text-sm uppercase tracking-wider text-white bg-gradient-to-r from-brand-500 via-brand-600 to-brand-700 hover:from-brand-600 hover:to-brand-850 shadow-[0_10px_35px_-10px_rgba(73,99,131,0.5)] dark:shadow-[0_10px_35px_-10px_rgba(73,99,131,0.5)] light:shadow-[0_10px_30px_rgba(73,99,131,0.3)] transition-all duration-300 hover:scale-[1.02] group"
          >
            <span>Apply For Fast-Track Setup</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#what-we-do"
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-8 py-4.5 rounded-2xl font-display font-bold text-sm uppercase tracking-wider text-neutral-300 hover:text-white dark:text-neutral-300 dark:hover:text-white light:text-brand-800 light:hover:text-brand-950 bg-white/5 hover:bg-white/10 dark:bg-white/5 dark:hover:bg-white/10 light:bg-neutral-100 light:hover:bg-neutral-200 transition-all duration-300 border border-white/5 dark:border-white/5 light:border-black/5"
          >
            <span>Explore The Systems</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* Absolute Credentials Ticker */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto pt-10 border-t border-white/5 dark:border-white/5 light:border-neutral-100 text-left">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-brand-500/10 dark:bg-brand-500/10 light:bg-brand-50 border border-brand-500/20 text-brand-300 dark:text-brand-300 light:text-brand-600 shrink-0">
              <Cpu className="w-5.5 h-5.5" />
            </div>
            <div>
              <h4 className="font-display font-extrabold text-[15px] text-white dark:text-white light:text-brand-950">
                100% Custom Infrastructure
              </h4>
              <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-600 leading-normal mt-0.5">
                We design and set up your branding, POD catalogs, and operational controls.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-brand-500/10 dark:bg-brand-500/10 light:bg-brand-50 border border-brand-500/20 text-brand-300 dark:text-brand-300 light:text-brand-600 shrink-0">
              <ShieldCheck className="w-5.5 h-5.5" />
            </div>
            <div>
              <h4 className="font-display font-extrabold text-[15px] text-white dark:text-white light:text-brand-950">
                11+ Year Ecommerce Pedigree
              </h4>
              <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-600 leading-normal mt-0.5">
                Rest safe knowing our systems are engineered by professional full-time merchants.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-brand-500/10 dark:bg-brand-500/10 light:bg-brand-50 border border-brand-500/20 text-brand-300 dark:text-brand-300 light:text-brand-600 shrink-0">
              <Sparkles className="w-5.5 h-5.5" />
            </div>
            <div>
              <h4 className="font-display font-extrabold text-[15px] text-white dark:text-white light:text-brand-950">
                AI Listing & SEO Pipelines
              </h4>
              <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-600 leading-normal mt-0.5">
                Unlock instant upscaling, bulk listing tags, and one-click shop sync.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
