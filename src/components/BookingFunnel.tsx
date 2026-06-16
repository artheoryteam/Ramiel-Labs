import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Globe, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  MessageSquare, 
  Timer, 
  Check, 
  HelpCircle,
  CalendarCheck,
  Briefcase,
  TrendingUp,
  User,
  Mail,
  Phone
} from 'lucide-react';
import { ApplicationSubmission, BookedMeeting } from '../types';

export default function BookingFunnel() {
  // Wizard steps: 'apply' | 'book' | 'success'
  const [funnelStep, setFunnelStep] = useState<'apply' | 'book' | 'success'>('apply');
  
  // Application Data state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState<'beginner' | 'intermediate' | 'experienced'>('beginner');
  const [commitment, setCommitment] = useState('1-2 Hours / Day');
  const [budget, setBudget] = useState('$1,000 - $5,000');
  const [aboutMe, setAboutMe] = useState('');
  const [submittingApply, setSubmittingApply] = useState(false);
  const [createdAppId, setCreatedAppId] = useState('');

  // Calendar booking state
  const [timezone, setTimezone] = useState('US/Eastern (GMT-4)');
  const [selectedDayIndex, setSelectedDayIndex] = useState(1); // Default to second available day
  const [selectedSlotIndex, setSelectedSlotIndex] = useState(-1);
  const [meetingNotes, setMeetingNotes] = useState('');
  const [isBookingMeeting, setIsBookingMeeting] = useState(false);
  
  // Final state
  const [bookedDetails, setBookedDetails] = useState<BookedMeeting | null>(null);

  // Timezones options
  const timezonesList = [
    'US/Eastern (GMT-4)',
    'US/Central (GMT-5)',
    'US/Mountain (GMT-6)',
    'US/Pacific (GMT-7)',
    'GMT/Western Europe',
    'AEST (Australia GMT+10)',
    'Singapore/Hong Kong (GMT+8)'
  ];

  // Calendar dates list (June 2026, custom list of dates for this demo)
  const availableDays = [
    { label: 'Wed', dateNum: '17', monthName: 'June', relative: 'Tomorrow' },
    { label: 'Thu', dateNum: '18', monthName: 'June', relative: 'Recommended' },
    { label: 'Fri', dateNum: '19', monthName: 'June', relative: 'Almost Full' },
    { label: 'Mon', dateNum: '22', monthName: 'June', relative: 'Available' },
    { label: 'Tue', dateNum: '23', monthName: 'June', relative: 'Available' },
    { label: 'Wed', dateNum: '24', monthName: 'June', relative: 'Available' },
  ];

  // Mock available timeslots
  const timeSlots = [
    '09:30 AM',
    '10:45 AM',
    '11:15 AM',
    '01:30 PM',
    '03:00 PM',
    '04:15 PM',
  ];

  // Handle application submission
  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      alert('Please complete all required fields.');
      return;
    }

    setSubmittingApply(true);
    
    // Simulate real network synchronization
    setTimeout(() => {
      const submissionId = 'app-' + Math.random().toString(36).substr(2, 9);
      
      const newSubmission: ApplicationSubmission = {
        id: submissionId,
        fullName,
        email,
        phone,
        experienceLevel: experience,
        commitmentTime: commitment,
        capitalBudget: budget,
        aboutMe: aboutMe || 'No additional notes listed.',
        status: 'pending',
        submittedAt: new Date().toISOString()
      };

      // Store in local storage
      const existing: ApplicationSubmission[] = JSON.parse(localStorage.getItem('ramiel_leads') || '[]');
      existing.unshift(newSubmission);
      localStorage.setItem('ramiel_leads', JSON.stringify(existing));

      // Trigger dispatch event to let AdminPanel know (if open)
      window.dispatchEvent(new Event('leads_updated'));

      setCreatedAppId(submissionId);
      setSubmittingApply(false);
      setFunnelStep('book');
      
      // Auto-scroll to top of calendar section for clean interactive experience
      const container = document.getElementById('booking-engine');
      if (container) {
        container.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1200);
  };

  // Handle booking appointment
  const handleMeetingBook = () => {
    if (selectedSlotIndex === -1) {
      alert('Please select a preferred visual timeslot.');
      return;
    }

    setIsBookingMeeting(true);

    setTimeout(() => {
      const meetingId = 'meet-' + Math.random().toString(36).substr(2, 9);
      const chosenDay = availableDays[selectedDayIndex];
      const dateFormat = `${chosenDay.label}, ${chosenDay.monthName} ${chosenDay.dateNum}, 2026`;
      const slotFormat = timeSlots[selectedSlotIndex];

      const newMeeting: BookedMeeting = {
        id: meetingId,
        applicationId: createdAppId,
        name: fullName || 'Anonymous Partner',
        email: email || 'No email',
        date: dateFormat,
        timeSlot: slotFormat,
        timezone: timezone,
        notes: meetingNotes || 'Niche optimization session',
        bookedAt: new Date().toISOString()
      };

      // Store in local storage
      const existing: BookedMeeting[] = JSON.parse(localStorage.getItem('ramiel_meetings') || '[]');
      existing.unshift(newMeeting);
      localStorage.setItem('ramiel_meetings', JSON.stringify(existing));

      // Trigger custom update events
      window.dispatchEvent(new Event('meetings_updated'));

      setBookedDetails(newMeeting);
      setIsBookingMeeting(false);
      setFunnelStep('success');

      // Scroll smoothly
      const container = document.getElementById('booking-engine');
      if (container) {
        container.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1500);
  };

  // Force reset funnel if they want to re-book or submit again
  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setExperience('beginner');
    setCommitment('1-2 Hours / Day');
    setBudget('$1,000 - $5,000');
    setAboutMe('');
    setSelectedSlotIndex(-1);
    setMeetingNotes('');
    setFunnelStep('apply');
  };

  return (
    <section id="booking-engine" className="relative py-28 bg-neutral-950 dark:bg-brand-950 light:bg-white text-white dark:text-white light:text-brand-950">
      
      {/* Absolute ambient lights behind booking card */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[30%] right-[10%] w-[30rem] h-[30rem] bg-brand-500/10 rounded-full blur-[100px] glow-bg"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#f59e0b] font-bold block mb-3">
            SECURE EXCLUSIVE DEPLOYMENT KEY
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4 text-white dark:text-white light:text-brand-950">
            Book Your Free Strategy Call
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-brand-700 leading-relaxed max-w-2xl mx-auto">
            Our team builds the Etsy shop branding, integrates custom AI workflow engines, and hands you complete operation controls. Claim your slot below to see if your niche fits.
          </p>
        </div>

        {/* Wizard Main Container Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Block: Authority bullet points (5 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Main credentials block */}
            <div className="p-6.5 rounded-3xl bg-white/[0.02] dark:bg-white/[0.02] light:bg-brand-50/50 border border-white/5 dark:border-white/5 light:border-black/5 flex flex-col justify-between shadow-xs">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f59e0b]/10 text-[#fbbf24] border border-[#f59e0b]/20 font-mono text-[9px] uppercase font-bold mb-6">
                <Timer className="w-3.5 h-3.5" />
                <span>100% Free Strategy Session</span>
              </div>

              <h3 className="font-display font-black text-xl text-white dark:text-white light:text-brand-950 mb-4 tracking-tight leading-snug">
                Your Strategic Overview
              </h3>

              <div className="space-y-4 font-sans text-xs sm:text-[13px] text-neutral-300 dark:text-neutral-300 light:text-brand-800 leading-relaxed font-light">
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white dark:text-white light:text-brand-950 font-display">Niche Discovery Audit</span>
                    We scan active transaction velocities in 500+ categories to suggest options matching your initial budget range.
                  </div>
                </div>

                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white dark:text-white light:text-brand-950 font-display">Systems Blueprint Demo</span>
                    Watch a live dashboard review showing the automated listing creation, 3D mockups, and bulk SEO publish mapping.
                  </div>
                </div>

                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white dark:text-white light:text-brand-950 font-display">Operational Capacity Fit check</span>
                    Verify if you meet the active criteria for hands-free order-provider integrations.
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/5 dark:border-white/5 light:border-neutral-200">
                <p className="font-mono text-[10px] text-neutral-400 dark:text-neutral-400 light:text-brand-600 uppercase tracking-widest font-black">
                  🛡️ Ramiel Labs Guarantee
                </p>
                <p className="font-sans text-[11px] text-neutral-500 dark:text-neutral-500 light:text-brand-700 leading-normal mt-1 font-light">
                  This call is purely strategic. No bait-and-switch pricing, no high-pressure course-selling pitches.
                </p>
              </div>
            </div>

            {/* Testimonial Quote Overlay card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-brand-900/60 to-brand-950/60 dark:from-brand-900/60 dark:to-brand-950/60 light:from-brand-50 light:to-brand-100/50 border border-brand-500/10 flex flex-col justify-between shadow-md relative">
              <span className="font-display font-black text-4xl text-brand-500/20 absolute top-2 right-4">“</span>
              <p className="font-sans text-xs italic text-neutral-300 dark:text-neutral-300 light:text-brand-800 leading-relaxed font-light mb-4 relative z-10">
                "Within 5 business days, my store branding was custom built, the automated tags pipeline was connected, and I published my first 30 AI designs in one-click. It is unbelievably fast."
              </p>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-brand-400 flex items-center justify-center font-mono text-[10px] font-bold text-white">
                  SJ
                </div>
                <div>
                  <h5 className="font-display font-bold text-[11px] text-white dark:text-white light:text-brand-950 font-bold leading-none">Sarah Jenkins</h5>
                  <span className="font-mono text-[9px] text-[#fbbf24] uppercase font-bold tracking-widest mt-0.5 block">Store Partner</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Block: Interactive Form / Calendar Wizard Panel (8 cols) */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl p-6 sm:p-10 bg-white/[0.02] dark:bg-white/[0.02] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 shadow-2xl relative overflow-hidden">
              
              {/* Stepper counter indicator */}
              <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/5 dark:border-white/5 light:border-neutral-150">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-bold ${
                    funnelStep === 'apply' 
                      ? 'bg-brand-500 text-white' 
                      : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {funnelStep !== 'apply' ? <Check className="w-3.5 h-3.5" /> : '1'}
                  </span>
                  <span className={`font-display text-xs sm:text-sm font-bold ${
                    funnelStep === 'apply' ? 'text-white dark:text-white light:text-brand-950 font-black' : 'text-neutral-500 dark:text-neutral-500 light:text-brand-500'
                  }`}>
                    1. Application Questionnaire
                  </span>
                </div>

                <div className="h-[1px] w-8 sm:w-12 bg-white/10 dark:bg-white/10 light:bg-neutral-200"></div>

                <div className="flex items-center space-x-1 sm:space-x-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-bold ${
                    funnelStep === 'book' 
                      ? 'bg-brand-500 text-white' 
                      : funnelStep === 'success' 
                      ? 'bg-emerald-500/20 text-emerald-400' 
                      : 'bg-white/5 dark:bg-white/5 light:bg-neutral-100 text-neutral-400 dark:text-neutral-400 light:text-brand-500'
                  }`}>
                    {funnelStep === 'success' ? <Check className="w-3.5 h-3.5" /> : '2'}
                  </span>
                  <span className={`font-display text-xs sm:text-sm font-bold ${
                    funnelStep === 'book' ? 'text-white dark:text-white light:text-brand-950 font-black' : 'text-neutral-500 dark:text-neutral-500 light:text-brand-500'
                  }`}>
                    2. Select Timeslot
                  </span>
                </div>
              </div>


              {/* STEP 1: Qualification Form */}
              {funnelStep === 'apply' && (
                <form onSubmit={handleApplySubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5">
                    
                    {/* Full Name */}
                    <div>
                      <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-2">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-500" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder=" Sarah Jenkins"
                          className="w-full pl-10 pr-4 py-3.5 text-sm rounded-xl bg-white/5 dark:bg-white/5 light:bg-neutral-50 border border-white/5 dark:border-white/5 light:border-neutral-200 text-white dark:text-white light:text-brand-950 focus:outline-none focus:border-brand-500 focus:bg-white/[0.04] transition-all font-sans"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-2">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-500" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder=" sarah@jenkins.com"
                          className="w-full pl-10 pr-4 py-3.5 text-sm rounded-xl bg-white/5 dark:bg-white/5 light:bg-neutral-50 border border-white/5 dark:border-white/5 light:border-neutral-200 text-white dark:text-white light:text-brand-950 focus:outline-none focus:border-brand-500 focus:bg-white/[0.04] transition-all font-sans"
                        />
                      </div>
                    </div>

                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5">

                    {/* Phone Number */}
                    <div>
                      <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-2">
                        Phone Number (SMS Confirm) <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-500" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 019-2834"
                          className="w-full pl-10 pr-4 py-3.5 text-sm rounded-xl bg-white/5 dark:bg-white/5 light:bg-neutral-50 border border-white/5 dark:border-white/5 light:border-neutral-200 text-white dark:text-white light:text-brand-950 focus:outline-none focus:border-brand-500 focus:bg-white/[0.04] transition-all font-sans"
                        />
                      </div>
                    </div>

                    {/* Experience level */}
                    <div>
                      <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-2">
                        Ecommerce Background Status
                      </label>
                      <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value as any)}
                        className="w-full px-4 py-3.5 text-sm rounded-xl bg-white/5 dark:bg-white/5 light:bg-neutral-50 border border-white/5 dark:border-white/5 light:border-neutral-200 text-white dark:text-white light:text-brand-950 focus:outline-none focus:border-brand-500 focus:bg-white/[0.04] transition-all font-sans"
                      >
                        <option value="beginner" className="text-neutral-900 bg-white">Beginner (First Ever Business)</option>
                        <option value="intermediate" className="text-neutral-900 bg-white">Moderate (Some Side Gigs)</option>
                        <option value="experienced" className="text-neutral-900 bg-white">Experienced Store Owner</option>
                      </select>
                    </div>

                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5">
                    
                    {/* Commitment Time Selection */}
                    <div>
                      <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-2">
                        Weekly Time Available to Admin
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['1-2 Hrs/Day', '3-5 Hrs/Day', 'Flexible'].map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setCommitment(time)}
                            className={`py-2 text-[11px] font-mono rounded-lg border font-bold uppercase transition-all duration-200 ${
                              commitment === time
                                ? 'bg-brand-500 border-brand-500 text-white'
                                : 'bg-white/5 dark:bg-white/5 light:bg-neutral-50 border-white/5 dark:border-white/5 light:border-neutral-200 text-neutral-400 dark:text-neutral-400 light:text-brand-700 hover:bg-white/10 dark:hover:bg-white/10'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Capital Alloc Budget */}
                    <div>
                      <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-2">
                        Estimated Capital Available
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['<$1,000', '$1k - $5k', '$5k+'].map((cap) => (
                          <button
                            key={cap}
                            type="button"
                            onClick={() => setBudget(cap)}
                            className={`py-2 text-[11px] font-mono rounded-lg border font-bold uppercase transition-all duration-200 ${
                              budget === cap
                                ? 'bg-brand-500 border-brand-500 text-white'
                                : 'bg-white/5 dark:bg-white/5 light:bg-neutral-50 border-white/5 dark:border-white/5 light:border-neutral-200 text-neutral-400 dark:text-neutral-400 light:text-brand-700 hover:bg-white/10 dark:hover:bg-white/10'
                            }`}
                          >
                            {cap}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* About Me Info */}
                  <div>
                    <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-2">
                      Brief Bio / Business Goals
                    </label>
                    <textarea
                      rows={3}
                      value={aboutMe}
                      onChange={(e) => setAboutMe(e.target.value)}
                      placeholder="e.g. Busy professional seeking an automated stream using print-on-demand modeling. Looking to launch within the clothing/canvas niche."
                      className="w-full px-4 py-3 text-sm rounded-xl bg-white/5 dark:bg-white/5 light:bg-neutral-50 border border-white/5 dark:border-white/5 light:border-neutral-200 text-white dark:text-white light:text-brand-950 focus:outline-none focus:border-brand-500 focus:bg-white/[0.04] transition-all font-sans"
                    ></textarea>
                  </div>

                  {/* Submit application Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submittingApply}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800 transition-all font-display font-bold uppercase text-xs tracking-widest text-white shadow-lg shadow-brand-500/10 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {submittingApply ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Syncing Credentials...</span>
                        </>
                      ) : (
                        <span>Verify & Unlock Timeslots</span>
                      )}
                    </button>
                  </div>

                </form>
              )}


              {/* STEP 2: Custom Calendar Picker Layout */}
              {funnelStep === 'book' && (
                <div className="space-y-6">
                  
                  {/* timezone dropdown */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-xl bg-white/5 dark:bg-white/5 light:bg-neutral-50 border border-white/5 dark:border-white/5 light:border-neutral-200">
                    <div className="flex items-center gap-2 text-neutral-300 dark:text-neutral-300 light:text-brand-900 font-mono text-xs uppercase font-extrabold">
                      <Globe className="w-4.5 h-4.5 text-brand-300 dark:text-brand-300 light:text-brand-600 animate-pulse" />
                      <span>Select Timezone</span>
                    </div>
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="border-none bg-transparent sm:bg-white/5 dark:sm:bg-white/5 light:bg-white text-xs font-mono font-bold uppercase py-1 px-2.5 rounded text-neutral-200 dark:text-neutral-200 light:text-brand-900 w-full sm:w-auto"
                    >
                      {timezonesList.map((tz) => (
                        <option key={tz} value={tz} className="text-neutral-900 bg-white">{tz}</option>
                      ))}
                    </select>
                  </div>

                  {/* Calendar Grid slider header */}
                  <div>
                    <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-3 flex items-center gap-1">
                      <CalendarIcon className="w-4 h-4 text-brand-300 dark:text-brand-300 light:text-brand-600" />
                      <span>1. Choose Strategy Call Date</span>
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {availableDays.map((day, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setSelectedDayIndex(idx);
                            setSelectedSlotIndex(-1); // reset slot when day changes
                          }}
                          className={`p-3.5 rounded-xl border flex flex-col items-center justify-center transition-all ${
                            selectedDayIndex === idx
                              ? 'bg-brand-500 border-brand-500 text-white shadow-md shadow-brand-500/20'
                              : 'bg-white/5 dark:bg-white/5 light:bg-neutral-50 border-white/5 dark:border-white/5 light:border-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-brand-800 hover:bg-white/10 dark:hover:bg-white/10'
                          }`}
                        >
                          <span className="font-sans text-[10px] uppercase font-light leading-none mb-1 text-neutral-400 dark:text-neutral-400 light:text-brand-600 transition-colors group-hover:text-white" style={selectedDayIndex === idx ? {color: 'white'} : undefined}>
                            {day.label}
                          </span>
                          <span className="font-display font-black text-lg leading-tight mb-1">
                            {day.dateNum}
                          </span>
                          <span className="font-mono text-[8px] font-bold tracking-widest leading-none bg-white/10 dark:bg-white/10 light:bg-brand-100/50 text-white/90 dark:text-white/90 light:text-brand-800 px-1 py-0.5 rounded uppercase">
                            {day.relative}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeslots display */}
                  <div>
                    <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-3 flex items-center gap-1">
                      <Clock className="w-4 h-4 text-brand-300 dark:text-brand-300 light:text-brand-600" />
                      <span>2. Choose 15-Min Timeslot ({availableDays[selectedDayIndex].relative})</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {timeSlots.map((slot, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedSlotIndex(idx)}
                          className={`p-3 rounded-lg border text-xs font-mono font-bold tracking-wider transition-all duration-200 uppercase ${
                            selectedSlotIndex === idx
                              ? 'bg-brand-500 border-brand-500 text-white shadow-md'
                              : 'bg-white/5 dark:bg-white/5 light:bg-neutral-50 border-white/5 dark:border-white/5 light:border-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-brand-800 hover:bg-white/10 dark:hover:bg-white/10'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Meeting special notes */}
                  <div>
                    <label className="block font-display font-semibold text-xs uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-brand-900 mb-2">
                      Discuss Topics or Competitors in mind
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-500" />
                      <input
                        type="text"
                        value={meetingNotes}
                        onChange={(e) => setMeetingNotes(e.target.value)}
                        placeholder="e.g. Sell wedding canvas prints, want direct Printify setup support..."
                        className="w-full pl-10 pr-4 py-3.5 text-xs rounded-xl bg-white/5 dark:bg-white/5 light:bg-neutral-50 border border-white/5 dark:border-white/5 light:border-neutral-200 text-white dark:text-white light:text-brand-950 focus:outline-none focus:border-brand-500 focus:bg-white/[0.04] transition-all font-sans animate-fade-in"
                      />
                    </div>
                  </div>

                  {/* Book / Back Action Buttons */}
                  <div className="flex gap-4 pt-4 border-t border-white/5 dark:border-white/5 light:border-neutral-150">
                    <button
                      onClick={() => setFunnelStep('apply')}
                      className="px-4 py-4 rounded-xl font-display text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 dark:bg-white/5 dark:hover:bg-white/10 light:bg-neutral-100 light:hover:bg-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-brand-800 transition-colors border border-white/5"
                    >
                      Back
                    </button>
                    
                    <button
                      onClick={handleMeetingBook}
                      disabled={isBookingMeeting}
                      className="flex-1 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800 transition-all font-display font-bold uppercase text-xs tracking-widest text-white shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isBookingMeeting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Locking Timeslot...</span>
                        </>
                      ) : (
                        <span>Secure Strategy Session & Launch Pipeline</span>
                      )}
                    </button>
                  </div>

                </div>
              )}


              {/* STEP 3: Complete Success confirmation */}
              {funnelStep === 'success' && bookedDetails && (
                <div className="text-center py-6 space-y-6 animate-fade-in">
                  
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/25 mb-4 animate-bounce">
                    <CalendarCheck className="w-8 h-8 text-emerald-400" />
                  </div>

                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white dark:text-white light:text-brand-950 tracking-tight leading-snug">
                    Strategy Session Secured!
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-neutral-400 dark:text-neutral-400 light:text-brand-700 max-w-xl mx-auto leading-relaxed">
                    Amazing job, <strong className="text-white dark:text-white light:text-brand-950 font-bold">{fullName}</strong>. A direct Zoom invitation has been dispatched to <strong className="text-brand-300 dark:text-brand-400 light:text-brand-700">{email}</strong>. Our lead architect will review your application parameters in ahead of our call.
                  </p>

                  {/* Summary receipt card */}
                  <div className="max-w-md mx-auto p-5 rounded-2xl bg-white/[0.02] dark:bg-white/[0.02] light:bg-neutral-50/50 border border-white/5 dark:border-white/5 light:border-neutral-200 text-left space-y-3 font-mono text-[11px] uppercase tracking-wider shadow-sm">
                    <div className="flex justify-between pb-2 border-b border-white/5">
                      <span className="text-neutral-500">Service Group</span>
                      <span className="text-neutral-200 dark:text-neutral-200 light:text-brand-950 font-bold font-sans">Etsy Automation Strategy Call</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-white/5">
                      <span className="text-neutral-500">Scheduled Date</span>
                      <span className="text-white dark:text-white light:text-brand-900 font-bold">{bookedDetails.date}</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-white/5">
                      <span className="text-neutral-500">Allocated Time</span>
                      <span className="text-white dark:text-white light:text-brand-900 font-bold">{bookedDetails.timeSlot}</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-white/5">
                      <span className="text-neutral-500">Assigned Timezone</span>
                      <span className="text-brand-300 dark:text-brand-300 light:text-brand-600 font-bold">{bookedDetails.timezone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Fast-Track Status</span>
                      <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md font-sans text-[10px]">APPROVED FOR PRE-SCREEN</span>
                    </div>
                  </div>

                  {/* Calendar Integration Placeholder buttons */}
                  <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-6">
                    <button
                      onClick={() => alert(`Simulating Google calendar event generation for ${bookedDetails.date} @ ${bookedDetails.timeSlot}. Check your browser notification preferences for calendar invites!`)}
                      className="flex-1 py-3 bg-white/5 hover:bg-white/10 dark:bg-white/5 dark:hover:bg-white/10 light:bg-neutral-100 light:hover:bg-neutral-200 text-xs font-mono font-bold tracking-widest text-[#fbbf24] uppercase rounded-xl transition-all border border-brand-500/10 flex items-center justify-center gap-1.5"
                    >
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Add to Google Cal</span>
                    </button>
                    
                    <button
                      onClick={handleReset}
                      className="flex-1 py-3 bg-brand-500/10 hover:bg-brand-500/20 text-xs font-mono font-bold tracking-widest text-brand-300 dark:text-brand-300 light:text-brand-700 uppercase rounded-xl transition-all border border-brand-500/20 flex items-center justify-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5 text-brand-300" />
                      <span>Book Another Slot</span>
                    </button>
                  </div>

                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
