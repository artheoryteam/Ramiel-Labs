import React from 'react';
import { CORE_FEATURES } from '../data';
import * as LucideIcons from 'lucide-react';

export default function Features() {
  // Helper to dynamically resolve lucide icons
  const getIcon = (name: string) => {
    switch (name) {
      case 'Store':
        return <LucideIcons.Store className="w-6 h-6 text-brand-300 dark:text-brand-300 light:text-brand-600" />;
      case 'Cpu':
        return <LucideIcons.Cpu className="w-6 h-6 text-brand-300 dark:text-brand-300 light:text-brand-600" />;
      case 'Sparkles':
        return <LucideIcons.Sparkles className="w-6 h-6 text-brand-300 dark:text-brand-300 light:text-brand-600" />;
      case 'Image':
        return <LucideIcons.Image className="w-6 h-6 text-brand-300 dark:text-brand-300 light:text-brand-600" />;
      case 'Search':
        return <LucideIcons.Search className="w-6 h-6 text-brand-300 dark:text-brand-300 light:text-brand-600" />;
      case 'Zap':
        return <LucideIcons.Zap className="w-6 h-6 text-brand-300 dark:text-brand-300 light:text-brand-600" />;
      case 'GraduationCap':
        return <LucideIcons.GraduationCap className="w-6 h-6 text-brand-300 dark:text-brand-300 light:text-brand-600" />;
      case 'Headphones':
        return <LucideIcons.Headphones className="w-6 h-6 text-brand-300 dark:text-brand-300 light:text-brand-600" />;
      default:
        return <LucideIcons.Layers className="w-6 h-6 text-brand-300 dark:text-brand-300 light:text-brand-600" />;
    }
  };

  return (
    <section id="what-we-do" className="relative py-28 bg-neutral-950 dark:bg-brand-950 light:bg-white text-white dark:text-white light:text-brand-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-300 dark:text-brand-300 light:text-brand-600 font-bold block mb-3">
            COMPLETE PIPELINE INSTALLED
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4 text-white dark:text-white light:text-brand-950">
            What Is Included in Your{' '}
            <span className="bg-gradient-to-r from-brand-300 via-white to-brand-400 dark:from-brand-300 dark:via-white dark:to-brand-400 light:from-brand-700 light:to-brand-500 bg-clip-text text-transparent">
              Etsy Automation System
            </span>
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed max-w-2xl mx-auto">
            We are not selling information. We engineer, deploy, and support the entire actual tech stack, design templates, and workflow automations.
          </p>
        </div>

        {/* Features Bento/Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CORE_FEATURES.map((item, index) => (
            <div
              key={item.id}
              className="group relative p-6.5 rounded-3xl bg-white/[0.01] dark:bg-white/[0.01] light:bg-neutral-50/50 border border-white/5 dark:border-white/5 light:border-black/5 hover:bg-gradient-to-b hover:from-white/[0.03] hover:to-transparent dark:hover:from-white/[0.03] dark:hover:to-transparent light:hover:from-brand-50 light:hover:to-brand-100/30 hover:border-brand-500/25 dark:hover:border-brand-500/25 light:hover:border-brand-500/35 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-lg"
            >
              {/* Highlight background blob */}
              <div className="absolute inset-0 bg-brand-500/0 group-hover:bg-brand-500/[0.01] rounded-3xl transition-colors pointer-events-none"></div>

              <div>
                {/* Header Icon Row */}
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-2xl bg-white/5 dark:bg-white/5 light:bg-brand-50 border border-white/5 dark:border-white/5 light:border-black/5 transition-colors group-hover:bg-brand-500/10">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="font-mono text-[10px] text-neutral-600 dark:text-neutral-600 light:text-brand-300 font-bold">
                    [ SYS-00{index+1} ]
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-[17px] text-white dark:text-white light:text-brand-950 mb-2 leading-snug group-hover:text-brand-300 light:group-hover:text-brand-700 transition-colors">
                  {item.title}
                </h3>

                <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed mb-6 font-light">
                  {item.description}
                </p>
              </div>

              {/* Action Checklist list */}
              <ul className="space-y-2 pt-4 border-t border-white/5 dark:border-white/5 light:border-neutral-200">
                {item.details.map((detail, ii) => (
                  <li key={ii} className="flex items-start gap-2 text-[11px] font-sans text-neutral-300 dark:text-neutral-300 light:text-brand-900 leading-normal font-light">
                    <span className="text-brand-400 dark:text-brand-400 light:text-brand-600 font-bold mt-0.5">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

            </div>
          ))}
        </div>

        {/* High-Converting Secondary Call to Action Anchor line */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-white/[0.02] dark:bg-white/[0.02] light:bg-neutral-50 border border-white/5 dark:border-white/5 light:border-neutral-100 max-w-2xl mx-auto">
            <span className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-700">
              ⚡️ Need custom features, API endpoints, or specific niches?
            </span>
            <a
              href="#booking-engine"
              className="text-xs font-display font-bold uppercase tracking-wider text-brand-300 hover:text-white dark:text-brand-300 dark:hover:text-white light:text-brand-800 light:hover:text-brand-950 flex items-center gap-1 group"
            >
              <span>Consult our Architect</span>
              <LucideIcons.ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
