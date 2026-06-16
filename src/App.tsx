import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import InteractiveComparison from './components/InteractiveComparison';
import RoiCalculator from './components/RoiCalculator';
import Features from './components/Features';
import Process from './components/Process';
import BookingFunnel from './components/BookingFunnel';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { ArrowUp, Play, Sparkles, Star, TrendingUp, ShieldCheck, Mail, Workflow } from 'lucide-react';

export default function App() {
  // Read theme parameter or default to true (Dark node)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('ramiel_theme');
    return saved !== null ? JSON.parse(saved) : true; // default dark mode for premium look
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Synchronize CSS class and localStorage
  useEffect(() => {
    localStorage.setItem('ramiel_theme', JSON.stringify(darkMode));
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle scroll trigger for Back To Top line
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen transition-colors duration-350 select-none ${
      darkMode 
        ? 'bg-neutral-950 text-neutral-100 dark' 
        : 'bg-white text-brand-950 light'
    }`}>
      
      {/* 1. Header Sticky Navigation Bar */}
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onOpenAdmin={() => setIsAdminOpen(true)} 
      />

      {/* 2. Hero Presentation Block */}
      <Hero />

      {/* 3. Credentials & Core Statistics counters */}
      <Stats />

      {/* 4. Complete System Features section */}
      <Features />

      {/* 5. Interactive Comparison Tool: Manual vs. Automated Way */}
      <InteractiveComparison />

      {/* 6. Dynamic ROI Savings Calculator */}
      <RoiCalculator />

      {/* 7. Onboarding Step Guidelines timelines */}
      <Process />

      {/* 8. Who This Is For (Dynamic Aesthetic Callout list) */}
      <section id="who-this-is-for" className="relative py-28 bg-neutral-950 dark:bg-brand-950 light:bg-white transition-colors">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] left-[5%] w-[35rem] h-[35rem] bg-brand-500/5 rounded-full blur-[100px] glow-bg"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Context Left details */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[#f59e0b] font-bold block">
                AUDIENCE PROFILE ALIGNMENT
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white dark:text-white light:text-brand-950 tracking-tight leading-tight">
                Designed For those Seeking Professional Leverage.
              </h2>
              <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed font-light">
                This is not a playground or a template bank. Ramiel Labs implements full custom Etsy businesses for those who value time and systematic efficiency.
              </p>
              
              <div className="p-4.5 rounded-2xl bg-white/[0.012] dark:bg-white/[0.012] light:bg-neutral-50 border border-white/5 dark:border-white/5 light:border-neutral-100 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="font-sans text-xs text-neutral-300 dark:text-neutral-300 light:text-brand-800 font-medium">
                  Includes Print-On-Demand direct manufacturing pipeline setup.
                </span>
              </div>
            </div>

            {/* Profiles grid right */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-6 rounded-2xl bg-white/[0.015] dark:bg-white/[0.015] light:bg-brand-50 border border-white/5 dark:border-white/5 light:border-neutral-150 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[9px] text-[#fbbf24] uppercase font-bold tracking-widest block mb-2.5">Cohort A</span>
                  <h4 className="font-display font-extrabold text-[15px] text-white dark:text-white light:text-brand-950 mb-1.5">Beginners Seeking Systems</h4>
                  <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed font-light">
                    Start a clean ecommerce loop without dedicating 12 months to coding, graphic editing, or keyword index optimization.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.015] dark:bg-white/[0.015] light:bg-brand-50 border border-white/5 dark:border-white/5 light:border-neutral-150 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[9px] text-[#fbbf24] uppercase font-bold tracking-widest block mb-2.5">Cohort B</span>
                  <h4 className="font-display font-extrabold text-[15px] text-white dark:text-white light:text-brand-950 mb-1.5">Working Professionals</h4>
                  <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed font-light">
                    Establish reliable asset portfolios that operate during working shifts using automated order processing APIs.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.015] dark:bg-white/[0.015] light:bg-brand-50 border border-white/5 dark:border-white/5 light:border-neutral-150 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[9px] text-[#fbbf24] uppercase font-bold tracking-widest block mb-2.5">Cohort C</span>
                  <h4 className="font-display font-extrabold text-[15px] text-white dark:text-white light:text-brand-950 mb-1.5">Working Parents</h4>
                  <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed font-light">
                    Reclaim manual family hours. Swap repetitive mockup editing and listing uploads for automated 1-click execution.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.015] dark:bg-white/[0.015] light:bg-brand-50 border border-white/5 dark:border-white/5 light:border-neutral-150 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[9px] text-[#fbbf24] uppercase font-bold tracking-widest block mb-2.5">Cohort D</span>
                  <h4 className="font-display font-extrabold text-[15px] text-white dark:text-white light:text-brand-950 mb-1.5">AI Leverage Enthusiasts</h4>
                  <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed font-light">
                    Harness custom-fine-tuned graphic suggestions, vector upscalers, and semantic SEO crawlers in one workspace.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 9. Testimonials reviews and results cards Carousel */}
      <Testimonials />

      {/* 10. Immersive Interactive Booking Questionnaire & Calendar selection engine */}
      <BookingFunnel />

      {/* 11. Frequently Asked Questions accordions list */}
      <Faq />

      {/* 12. Heavy Footer with Terms disclaimers */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* 13. Back to Top Bubble Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-brand-500/80 border border-brand-500 hover:bg-brand-600 hover:scale-105 transition-all text-white shadow-lg backdrop-blur-sm cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* 14. Developer Sandbox Dashboard (LocalStorage applicant reviewer screen) */}
      <AdminPanel 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
      />

    </div>
  );
}
