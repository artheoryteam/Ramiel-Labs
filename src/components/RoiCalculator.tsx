import React, { useState } from 'react';
import { Clock, DollarSign, Hourglass, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

export default function RoiCalculator() {
  const [productVolume, setProductVolume] = useState(150); // monthly products
  const [timeSpentPerProduct, setTimeSpentPerProduct] = useState(30); // minutes per product
  const [hourlyValue, setHourlyValue] = useState(45); // USD valuation of their hour

  // CALCULATIONS:
  // Manual hours spent per month
  const totalManualMinutes = productVolume * timeSpentPerProduct;
  const totalManualHours = Math.round(totalManualMinutes / 60);

  // Automation hours spent per month (takes about 1 minute per listing in our pipeline)
  const automatedHours = Math.round((productVolume * 1) / 60) || 1;

  // Hours saved per month
  const hoursSavedPerMonth = Math.max(0, totalManualHours - automatedHours);

  // Capital Equity Saved (reclaimed hours * hourly value)
  const standardEquitySaved = Math.round(hoursSavedPerMonth * hourlyValue);

  // Agency Equivalent Value (if they hired mock-up designers, copywriters, crop editors at $20/listing)
  const outsourceEquivalentSavings = Math.round(productVolume * 25);

  const totalValueUnlocked = standardEquitySaved + outsourceEquivalentSavings;

  return (
    <section id="roi-calculator" className="relative py-24 bg-neutral-900/40 dark:bg-brand-900/20 light:bg-brand-50/20 border-t border-white/5 dark:border-white/5 light:border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-300 dark:text-brand-300 light:text-brand-600 font-bold block mb-3">
            EQUITY PROVING ENGINE
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white dark:text-white light:text-brand-950 tracking-tight mb-4">
            Etsy Automation ROI Calculator
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed max-w-2xl mx-auto">
            Drag the parameters below to witness how much hours and design capital you generate dynamically under our infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Controls Segment */}
          <div className="lg:col-span-6 p-8 sm:p-10 rounded-3xl bg-white/[0.02] dark:bg-white/[0.02] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 flex flex-col justify-center shadow-lg">
            
            <div className="space-y-8">
              {/* Slider 1: Product Volume */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="font-display font-bold text-sm text-neutral-200 dark:text-neutral-200 light:text-brand-900">
                    Monthly Store Listings Count
                  </label>
                  <span className="font-mono text-xs font-bold px-3 py-1 bg-brand-500/10 dark:bg-brand-500/10 light:bg-brand-50 text-brand-300 dark:text-brand-300 light:text-brand-700 rounded-lg border border-brand-500/20">
                    {productVolume} listings
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="500"
                  step="10"
                  value={productVolume}
                  onChange={(e) => setProductVolume(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-200 accent-brand-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-neutral-500 mt-1.5">
                  <span>20 items</span>
                  <span>250 items (Medium Store)</span>
                  <span>500 items</span>
                </div>
              </div>

              {/* Slider 2: Time spent per listing manually */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="font-display font-bold text-sm text-neutral-200 dark:text-neutral-200 light:text-brand-900">
                    Manual Draft Time per Product
                  </label>
                  <span className="font-mono text-xs font-bold px-3 py-1 bg-brand-500/10 dark:bg-brand-500/10 light:bg-brand-50 text-brand-300 dark:text-brand-300 light:text-brand-700 rounded-lg border border-brand-500/20">
                    {timeSpentPerProduct} minutes
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="120"
                  step="5"
                  value={timeSpentPerProduct}
                  onChange={(e) => setTimeSpentPerProduct(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-200 accent-brand-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-neutral-500 mt-1.5">
                  <span>10 mins (Sketchy templates)</span>
                  <span>60 mins (Photoshop/Keywords)</span>
                  <span>120 mins</span>
                </div>
              </div>

              {/* Slider 3: Hourly Value */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="font-display font-bold text-sm text-neutral-200 dark:text-neutral-200 light:text-brand-900">
                    Your Personal Hourly Value
                  </label>
                  <span className="font-mono text-xs font-bold px-3 py-1 bg-brand-500/10 dark:bg-brand-500/10 light:bg-brand-50 text-brand-300 dark:text-brand-300 light:text-brand-700 rounded-lg border border-brand-500/20">
                    ${hourlyValue} / hr
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="150"
                  step="5"
                  value={hourlyValue}
                  onChange={(e) => setHourlyValue(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-200 accent-brand-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-neutral-500 mt-1.5">
                  <span>$15 / hr</span>
                  <span>$75 / hr (Professional)</span>
                  <span>$150 / hr</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 dark:border-white/5 light:border-neutral-100 flex items-center justify-between text-neutral-400 text-xs">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                No physical stock overhead required.
              </span>
              <span className="font-mono">POD Integration Model</span>
            </div>

          </div>

          {/* Results Output Screen (Luxury SaaS Slate layout) */}
          <div className="lg:col-span-6 rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-brand-900 to-brand-950 dark:from-brand-900 dark:to-brand-950 light:from-brand-900 light:to-brand-950 text-white flex flex-col justify-between shadow-2xl relative border border-white/10">
            
            <div>
              <div className="flex items-center gap-1.5 mb-6 text-brand-300">
                <Sparkles className="w-5 h-5 animate-pulse text-brand-400" />
                <span className="font-mono text-[10px] tracking-widest uppercase font-extrabold text-neutral-300">
                  Automation Leverage Report
                </span>
              </div>

              {/* Grid with Hours Saved & Capital Saved */}
              <div className="grid grid-cols-2 gap-6 mb-8 pt-2">
                <div className="p-4.5 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2 text-brand-300 font-mono text-[10px] uppercase tracking-widest mb-1.5 font-bold">
                    <Hourglass className="w-4.5 h-4.5" />
                    <span>Time Redeemed</span>
                  </div>
                  <div className="font-display font-black text-3xl sm:text-4xl text-white">
                    {hoursSavedPerMonth}
                    <span className="text-xl font-medium text-brand-300 ml-1">hrs</span>
                  </div>
                  <span className="text-[10px] text-neutral-400 block mt-1 leading-tight">
                    Saved monthly compared to Photoshop exhaustion.
                  </span>
                </div>

                <div className="p-4.5 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2 text-brand-300 font-mono text-[10px] uppercase tracking-widest mb-1.5 font-bold">
                    <TrendingUp className="w-4.5 h-4.5" />
                    <span>Productivity Boost</span>
                  </div>
                  <div className="font-display font-black text-3xl sm:text-4xl text-white">
                    12.5x
                  </div>
                  <span className="text-[10px] text-neutral-400 block mt-1 leading-tight">
                    Increase in publishing throughput rate.
                  </span>
                </div>
              </div>

              {/* Financial Metrics Stack */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-xs text-neutral-300 font-sans">Reclaimed Hourly Owner Equity</span>
                  <span className="font-mono text-sm font-bold text-brand-200">
                    ${standardEquitySaved.toLocaleString()} / mo
                  </span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-xs text-neutral-300 font-sans">Self-Design & Studio Fee Savings</span>
                  <span className="font-mono text-sm font-bold text-brand-200">
                    ${outsourceEquivalentSavings.toLocaleString()} / mo
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-brand-500/20 border border-brand-500/30">
                  <span className="text-xs text-white font-extrabold font-display">TOTAL VALUE DIRECT OUTLAY RECOVERED</span>
                  <span className="font-mono text-lg font-black text-[#6ee7b7] flex items-center">
                    <DollarSign className="w-4 h-4 shrink-0 -mr-0.5" />
                    {totalValueUnlocked.toLocaleString()} <span className="text-[10px] uppercase font-bold text-[#a7f3d0] ml-1">/mo</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#booking-engine"
                className="block text-center w-full py-4 rounded-xl font-display font-bold text-xs uppercase tracking-wider text-neutral-900 bg-white hover:bg-neutral-100 transition-colors duration-200 shadow-md"
              >
                Claim Your Automation Infrastructure
              </a>
              <p className="font-mono text-[9px] text-center text-neutral-400 mt-2.5 uppercase tracking-wider">
                Note: Projections depend on total output volumes. Data indicates performance parameters.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
