import React from 'react';
import { Sparkles, Mail, ShieldAlert, FileText, Lock, RefreshCw, Calendar, ArrowRight } from 'lucide-react';

interface FooterProps {
  onOpenAdmin: () => void;
}

export default function Footer({ onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-neutral-950 dark:bg-brand-950 light:bg-white text-neutral-400 dark:text-neutral-400 light:text-brand-950 border-t border-white/5 dark:border-white/5 light:border-neutral-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/5 dark:border-white/5 light:border-neutral-100">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center space-x-2.5">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-700">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-extrabold tracking-wider text-md text-white dark:text-white light:text-brand-950">
                RAMIEL LABS
              </span>
            </div>

            <p className="font-sans text-xs text-neutral-500 dark:text-neutral-500 light:text-brand-700 leading-relaxed font-light">
              We install turnkey Etsy Automation Systems powered by artificial intelligence and automated API feeds. We turn complex graphic design, tags syncing, and item uploading into a fully automated enterprise pipeline.
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              <Mail className="w-4.5 h-4.5 text-neutral-500" />
              <a
                href="mailto:support@ramiellabs.com"
                className="font-mono text-xs text-neutral-300 hover:text-white dark:text-neutral-300 dark:hover:text-white light:text-brand-700 light:hover:text-brand-950 transition-colors"
              >
                support@ramiellabs.com
              </a>
            </div>
          </div>

          {/* Nav system cols */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white dark:text-white light:text-brand-950">
              Company Navigation
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-neutral-500 dark:text-neutral-500 light:text-brand-800">
              <li>
                <a href="#what-we-do" className="hover:text-white dark:hover:text-white light:hover:text-brand-950 transition-colors">
                  Systems Architecture
                </a>
              </li>
              <li>
                <a href="#comparison" className="hover:text-white dark:hover:text-white light:hover:text-brand-950 transition-colors">
                  Manual vs. Automated Way
                </a>
              </li>
              <li>
                <a href="#roi-calculator" className="hover:text-white dark:hover:text-white light:hover:text-brand-950 transition-colors">
                  ROI Savings Engine
                </a>
              </li>
              <li>
                <a href="#booking-engine" className="hover:text-[#fbbf24] transition-colors flex items-center gap-1 font-bold">
                  <span>Secure 1-1 Demo Session</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal / Policy links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#fbbf24] flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>General Liability Policy</span>
            </h4>
            <div className="p-4 rounded-xl bg-white/[0.012] border border-white/5 text-[10px] sm:text-[11px] font-sans leading-relaxed text-neutral-500 dark:text-neutral-500 light:text-brand-700 space-y-2 font-light">
              <p>
                <strong>Etsy Disclaimer:</strong> Ramiel Labs is an independent systems integrator. ETSY is a trademark of Etsy, Inc. Our development platform is not officially endorsed, vetted, or affiliated with Etsy, Inc.
              </p>
              <p>
                <strong>Income Statement:</strong> All client sales representations, revenue figures, and metric indicators displayed relate to historical individual cases. Performance variables rest strictly on execution, niche conditions, and efforts.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright details row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-[10px] text-neutral-600 dark:text-neutral-600 light:text-brand-500">
          
          <div className="flex items-center gap-1.5 order-2 sm:order-1">
            <span>&copy; {currentYear} RAMIEL LABS. ALL RECLAIM RIGHTS DISPATCHED.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 order-1 sm:order-2">
            
            <button
              onClick={onOpenAdmin}
              className="hover:text-brand-300 transition-colors flex items-center gap-1 font-bold"
            >
              <span>🔒 Admin Lead Vault</span>
            </button>
            
            <span>•</span>
            
            <button
              onClick={() => alert('Terms of Service: By booking a strategy call, you represent that you are at least 18 years of age and seek custom development support. No guarantees are made regarding third-party platform policy compliance.')}
              className="hover:text-white transition-colors"
            >
              Terms of Use
            </button>

            <span>•</span>

            <button
              onClick={() => alert('Privacy Guidelines: We respect your personal information. Your contact parameters (Name, Email, Phone) are held strictly in private secure memory to align Strategy Call Zoom coordination and are never disseminated.')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>

          </div>

        </div>

      </div>
    </footer>
  );
}
