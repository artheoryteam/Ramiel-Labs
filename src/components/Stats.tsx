import React from 'react';
import { Award, Layers, Users, Zap } from 'lucide-react';

export default function Stats() {
  const statsList = [
    {
      id: 'st1',
      number: '11+',
      title: 'YEARS DEV EXPERIENCE',
      description: 'Tested and proven workflows in the trenches of real product creation.',
      icon: <Award className="w-5 h-5 text-brand-300 dark:text-brand-300 light:text-brand-600" />,
    },
    {
      id: 'st2',
      number: '$7M+',
      title: 'ECOM VOLUME GENERATED',
      description: 'Engineered processes backed by millions in historical transaction data.',
      icon: <Layers className="w-5 h-5 text-brand-300 dark:text-brand-300 light:text-brand-600" />,
    },
    {
      id: 'st3',
      number: '92%',
      title: 'MANUAL HOURS REDUCED',
      description: 'Average drop in tedious tasks like design work, upscaling, and tags matching.',
      icon: <Zap className="w-5 h-5 text-brand-300 dark:text-brand-300 light:text-brand-600" />,
    },
    {
      id: 'st4',
      number: '5-7 Days',
      title: 'READY-SET-LAUNCH SETUP',
      description: 'From blueprint approval to direct platform connection and training.',
      icon: <Users className="w-5 h-5 text-brand-300 dark:text-brand-300 light:text-brand-600" />,
    },
  ];

  return (
    <section className="relative py-16 bg-neutral-900/60 dark:bg-brand-900/40 light:bg-neutral-50/50 border-y border-white/5 dark:border-white/5 light:border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsList.map((stat, i) => (
            <div
              key={stat.id}
              className="relative p-6 rounded-2xl bg-white/[0.02] dark:bg-white/[0.02] light:bg-white/80 border border-white/5 dark:border-white/5 light:border-black/5 flex flex-col justify-between hover:border-brand-500/20 transition-all duration-300 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-brand-300 dark:text-brand-300 light:text-brand-600 font-bold">
                  {stat.title}
                </span>
                <div className="p-2 rounded-lg bg-white/5 dark:bg-white/5 light:bg-brand-50">
                  {stat.icon}
                </div>
              </div>
              <div>
                <div className="font-display font-black text-3xl sm:text-4xl text-white dark:text-white light:text-brand-950 tracking-tight mb-2">
                  {stat.number}
                </div>
                <p className="font-sans text-xs text-neutral-400 dark:text-neutral-400 light:text-brand-600 leading-relaxed font-light">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
